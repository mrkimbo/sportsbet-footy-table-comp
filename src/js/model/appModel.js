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

  var AppModel = function(_$rootScope, _$timeout, _APIService, _Config) {

    APIService = _APIService;
    Config = _Config;
    $rootScope = _$rootScope;
    $timeout = _$timeout;

    this.viewState = Config.State.Screen.SELECTION;
    this.isReturningUser = null;

    // Form data:
    this.entry = null;
    this.selections = new Array(10);

    this.init();
  };

  AppModel.prototype = {

    init: function() {
      APIService.apiSuccessHandler = angular.bind(this, this._onAPIResponse);
      APIService.apiErrorHandler = angular.bind(this, this._onAPIError);
    },

    isLandingScreen: function() {
      return this.viewState === Config.State.Screen.LANDING;
    },
    isSelectionScreen: function() {
      return this.viewState === Config.State.Screen.SELECTION;
    },
    isConfirmationScreen: function() {
      return this.viewState === Config.State.Screen.CONFIRMATION;
    },

    checkForEntry: function() {
      APIService.checkForEntry();
    },

    saveEntry: function(entry) {
      this.entry.phone = this.entry.phone.replace(/[^0-9]/g, '');
      var data = $.extend(this.entry, {
        selections: this.selections.join(',')
      });

      APIService.save(data);
    },

    selectFriend: function(friend, opt_idx) {
      this.selections[opt_idx || this._getFirstEmptySlot()] = {
        name: friend.name,
        id: friend.id,
        img: friend.picture.data.url
      };
    },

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

    _getFirstEmptySlot: function() {
      var i = -1;
      while(++i<this.selections.length) {
        if(!angular.isDefined(this.selections[i])) return i;
      }
      return -1;
    },

    _onAPIResponse: function(requestType, response) {
      log(this + '::onAPIResponse(' + requestType + ')',response);

      /*switch (requestType) {
        case 'insert':
          break;

        case 'update':
          break;

        case 'retrieve':
          this.isReturningUser = response.success;
          if (!response.success) break;

          // repopulated stored selections:
          angular.forEach(response.data.selections.split(','), function(id) {
            this.addSelection(id);
          }, this);
          this._entry = response.data;
          delete this._entry.selections;

          log(this + '::onAPIResponse()', this._entry);
          break;
      }*/

      if(!response.success) {
        this._onAPIError.apply(this, arguments);
        return;
      }
    },

    _onAPIError: function(responseType, response) {
      log(this + '::onAPIError()',arguments);

      // ToDo: handle API non-authentication error

    },

    toString: function() {
      return 'AppModel';
    }

  };

  AppModel.$inject = ['$rootScope', '$timeout', 'APIService', 'Config'];
  angular.module('App').service('AppModel', AppModel);

})();
