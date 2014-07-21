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
    this._entry = null;
    this._selections = [];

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
      this._entry.phone = this._entry.phone.replace(/[^0-9]/g, '');
      var data = $.extend(this._entry, {
        fb_id: this._userInfo.id,
        selections: this._selections.join(',')
      });

      APIService.save(data);
    },

    addSelection: function(id) {
      this._selections.push(id);
    },

    removeSelection: function(id) {
      this._selections.splice(this._selections.indexOf(id), 1);
    },

    _onAPIResponse: function(requestType, response) {
      log(this + '::onAPIResponse(' + requestType + ')',response);

      switch (requestType) {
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
      }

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
