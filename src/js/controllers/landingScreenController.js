/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 11:21
 */

/* global log, angular, TweenLite, Quad */

(function() {

  'use strict';

  var Config, $timeout, $scope;

  function Controller(_$scope, $element, _$timeout, _Config, FBModel, AppModel,
                      Metrics)
  {
    // globals:
    Config = _Config;
    $scope = _$scope;
    $timeout = _$timeout;

    // class props:
    this._el = $element;
    this._appModel = AppModel;
    this._fbModel = FBModel;

    // scope refs:

    this.init();
  }

  Controller.prototype = {

    init: function() {
      this._getElements();
      this._addListeners();

      log(this + '::init() - fbModel.ready: ' + $scope.fbModel.ready);
    },

    _getElements: function() {
      // store references to view elements
    },

    _addListeners: function() {
      $scope.$on(
        Config.Event.FB.READY,
        angular.bind(this, this._onFacebookReady)
      );
    },

    _onFacebookReady: function() {
      log(this + '::onFacebookReady()');
      this._appModel.checkForEntry(this._fbModel.getUserId());
    },

    toString: function() {
      return 'LandingScreenController';
    }

  };

  Controller.$inject = [
    '$scope', '$element', '$timeout',
    'Config', 'FBModel',  'AppModel', 'Metrics'
  ];
  angular.module('App').controller('LandingScreenController', Controller);

})();
