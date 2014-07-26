/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 10:42
 */

/* global angular, log */

(function() {

  'use strict';

  var APIService, Config, $rootScope, $timeout;

  var Fields = {
    FIRST_NAME: 0,
    LAST_NAME: 1,
    EMAIL: 2,
    STATE: 3,
    PHONE: 4
  };

  var AppModel = function(_$rootScope, _$timeout, _APIService, _Config) {

    APIService = _APIService;
    Config = _Config;
    $rootScope = _$rootScope;
    $timeout = _$timeout;

    this.viewState = Config.State.Screen.LANDING;
    this.isReturningUser = null;

    // Form data:
    this.firstName = '';
    this.lastName = '';
    this.email = '';
    this.state = '';
    this.phone = '';

    // seat selections:
    this.selections = new Array(10);

    this.init();
  };

  AppModel.prototype = {

    init: function() {
      APIService.apiSuccessHandler = angular.bind(this, this._onAPIResponse);
      APIService.apiErrorHandler = angular.bind(this, this._onAPIError);
    },

    /**
     * Check if all seats on table are filled.
     * @return {boolean}
     */
    tableIsFull: function() {
      for(var i=0, len=this.selections.length; i<len; i++) {
        if(!angular.isDefined(this.selections[i])) return false;
      }
      return true;
    },

    /**
     * Pre-populate entry form with user's FB details:
     * @param {Object} fbInfo
     */
    applyFBInfo: function(fbInfo) {
      log(this + '::applyFBInfo()',fbInfo);
      this.firstName = fbInfo.first_name;
      this.lastName = fbInfo.last_name;
      this.email = fbInfo.email;
      log(this);
    },

    /**
     * Load previous entry for user from DB.
     */
    checkForEntry: function() {
      APIService.checkForEntry();
    },

    validateInput: function(idx) {
      switch(idx) {
        case Fields.FIRST_NAME:
          this.firstName = this._sanitizeString(this.firstName);
          return this.firstName.length >= 2;

        case Fields.LAST_NAME:
          this.lastName = this._sanitizeString(this.lastName);
          return this.lastName.length >= 2;

        case Fields.EMAIL:
          break;

        case Fields.STATE:
          break;

        case Fields.PHONE:
          break;
      }
    },

    _sanitizeString: function(value) {
      return value.replace(/\W/g,'');
    },

    /**
     * Save entry to DB.
     * @param entry
     */
    saveEntry: function(entry, profileImg) {

      // Create entry data:
      var data = {
        first_name: this.firstName,
        last_name: this.lastName,
        email: this.email,
        state: this.state,
        phone: this.phone.replace(/[^0-9]/g, ''),
        selections: this.selections.join(',')
      };

      // Create avatar data for image generation:
      var images = [];
      angular.forEach(this.selections, function(item) {
        images.push(item.img);
      });

      // ToDo: Use promise here?
      APIService.save(data, images);
    },

    /**
     * Select a friend in the friend list.
     * @param {Object} friend Friend object
     * @param {number=} opt_idx Optional seat number
     */
    selectFriend: function(friend, opt_idx) {
      this.selections[opt_idx || this._getFirstEmptySeat()] = {
        name: friend.name,
        id: friend.id,
        img: friend.picture.data.url
      };
    },

    /**
     * Unselect a friend in the friend list.
     * @param {Object} friend Friend object
     * @param {number=} opt_idx Optional seat number
     * @return {boolean}
     */
    deselectFriend: function(friend, opt_idx) {
      for(var i=0; i<this.selections.length; i++) {
        if(!angular.isDefined(this.selections[i])) continue;
        if(this.selections[i].id === friend.id) {
          delete this.selections[i];
          return true;
        }
      }
      return false;
    },

    _getAvatars: function() {

    },

    /**
     * Find first available seat at the table.
     * @return {number}
     * @private
     */
    _getFirstEmptySeat: function() {
      var i = -1;
      while(++i<this.selections.length) {
        if(!angular.isDefined(this.selections[i])) return i;
      }
      return -1;
    },

    /**
     * Handle successful API response
     * @param {string} requestType
     * @param {Object} response
     * @private
     */
    _onAPIResponse: function(requestType, response) {
      log(this + '::onAPIResponse(' + requestType + ')',response);

      if(!response.success) {
        this._onAPIError.apply(this, arguments);
        return;
      }
    },

    /**
     * Handle API error
     * @param {string} responseType
     * @param {Object} response
     * @private
     */
    _onAPIError: function(responseType, response) {
      log(this + '::onAPIError()',arguments);

      // ToDo: handle API non-authentication error

    },

    /**
     * Class identifier
     * @return {string}
     */
    toString: function() {
      return 'AppModel';
    }

  };

  AppModel.$inject = ['$rootScope', '$timeout', 'APIService', 'Config'];
  angular.module('App').service('AppModel', AppModel);

})();
