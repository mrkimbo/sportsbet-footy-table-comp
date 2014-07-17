/**
 * Created with WebStorm.
 * User: kimh
 * Date: 12/07/2014
 * Time: 16:11
 */

/* global angular, FB, log, utils */

(function() {

  'use strict';

  var $rootScope, FBService, APIService, Config;

  var FBModel = function(_$rootScope, _FacebookService, _APIService, _Config) {

    // globals:
    $rootScope = _$rootScope;
    FBService = _FacebookService;
    APIService = _APIService;
    Config = _Config;

    this.state = FBModel.STATE.not_set;
    this.ready = false;
    this._appId = null;

    this._accessToken = null;
    this._userInfo = null;
    this._friends = null;
    this._hasLike = null;
    this._canPost = null;
  };

  FBModel.STATE = {
    not_set: -1,
    unknown: 0,
    fb_auth: 1,
    app_auth: 2
  };

  FBModel.basicPermissions = 'public_profile,email,user_likes,user_friends';
  FBModel.extendedPermissions = 'publish_actions';

  FBModel.prototype = {

    init: function(appId) {
      log(this + '::init(' + appId + ')');
      this._appId = appId;

      FBService.statusCallback = angular.bind(this, this._onStatusChange);
      FBService.apiCallback = angular.bind(this, this._onAPIResponse);

      FBService.init(this._appId);
      FBService.getLoginStatus();
    },

    _onStatusChange: function(response) {
      log(this + '::onStatusChange()', response);

      switch(response.status.toLowerCase()) {
        case 'connected':
          this._accessToken = response.authResponse.accessToken;
          this.state = FBModel.STATE.app_auth;

          FBService.getBasicInfo();
          FBService.getTaggableFriends();
          FBService.checkSBLike();
          FBService.checkPermissions();
          break;

        case 'not_authorized':
          this.state = FBModel.STATE.fb_auth;
          break;

        default:
          this.state = FBModel.STATE.unknown;
          break;
      }
    },

    _onAPIResponse: function(requestType, response) {
      log(this + '::onAPIResponse(' + requestType + ')');

      switch(requestType) {
        case 'basic-info':
          this._userInfo = response;
          //this.checkForEntry();
          break;

        case 'friends':
          var item;
          this._friends = response.data;
          if(response.paging.hasOwnProperty('next')) {
            // ToDo: Do I need to handle paged friend response?
          }
          break;

        case 'perms':
          this._canPost = false;
          angular.forEach(response.data, function(value) {
            if(value.permission === 'publish_actions') {
              this._canPost = value.status === 'granted';
            }
          }, this);
          break;

        case 'check-sb-like':
          this._hasLike = response.data.length >= 1;
          break;
      }

      if(this._isReady()) {
        $rootScope.$broadcast(Config.Event.FB.READY);
      }
    },

    _isReady: function() {
      return this.state === FBModel.STATE.app_auth &&
        this._userInfo !== null &&
        this._friends !== null &&
        this._canPost !== null &&
        this._hasLike !== null;
    },

    isAuthorised: function() {
      return this.state === FBModel.STATE.app_auth;
    },

    getUserId: function() {
      return this._userInfo ? this._userInfo.id : null;
    },

    toString: function() {
      return 'FBModel';
    }

  };

  FBModel.$inject = ['$rootScope', 'FacebookService', 'APIService', 'Config'];
  angular.module('App').service('FBModel', FBModel);

})();
