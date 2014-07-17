/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 10:42
 */

/* global angular, log */

(function() {

  'use strict';

  var APIService, Config, $rootScope;

  var AppModel = function(_$rootScope, _APIService, _Config) {

    APIService = _APIService;
    Config = _Config;
    $rootScope = _$rootScope;

    this.viewState = AppModel.Screen.landing;
    this.isReturningUser = null;

    // Form data:
    this._entry = null;
    this._selections = [];

    this.init();
  };

  AppModel.Screen = {
    landing: 'html/landing.html',
    selection: 'html/selection.html',
    confirmation: 'html/confirm.html'
  };

  AppModel.prototype = {

    init: function() {
      APIService.apiSuccessHandler = angular.bind(this, this._onAPIResponse);
      APIService.apiErrorHandler = angular.bind(this, this._onAPIError);
    },

    isLandingScreen: function() {
      return this.viewState === AppModel.Screen.landing;
    },
    isSelectionScreen: function() {
      return this.viewState === AppModel.Screen.selection;
    },
    isConfirmationScreen: function() {
      return this.viewState === AppModel.Screen.confirmation;
    },

    checkForEntry: function(fb_id) {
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
      //$.event.trigger(FBModel.Event.SELECTION_ADDED, id);
    },

    removeSelection: function(id) {
      this._selections.splice(this._selections.indexOf(id), 1);
      //$.event.trigger(FBModel.Event.SELECTION_REMOVED, id);
    },

    _onAPIResponse: function(responseType, response) {
      log(this + '::onAPIResponse(' + responseType + ')',response);

      switch (responseType) {
        case 'insert':
          break;

        case 'update':
          break;

        case 'retrieve':
          this._isReturningUser = response.success;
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

      // dispatch event to notify listeners of model update:

    },

    onAPIError: function() {
      log(this + '::onAPIError()',arguments);
    },

    toString: function() {
      return 'AppModel';
    }

  };

  AppModel.$inject = ['$rootScope', 'APIService', 'Config'];
  angular.module('App').service('AppModel', AppModel);

})();
