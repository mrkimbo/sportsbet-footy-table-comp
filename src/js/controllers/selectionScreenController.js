/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 11:23
 */

/* global log, angular, TweenLite, Quad */

(function() {

  'use strict';

  var $scope, $timeout, Config;

  function SelectionScreenController(
    _$scope, _$timeout, $element, _Config, FBModel, AppModel, Metrics) {

    // globals:
    Config = _Config;
    $scope = _$scope;
    $timeout = _$timeout;

    // class props:
    this._el = $element;
    this._appModel = AppModel;
    this._fbModel = FBModel;

    // scope refs:
    $scope.friendFilter = '';

    this.init();
  }

  SelectionScreenController.prototype = {

    init: function() {
      this._getElements();
      this._addListeners();
    },

    _getElements: function() {

    },

    _fetchUserInfo: function() {
      if(!this._fbModel.isAuthorised()) return;

      this._fbModel.getUserInfo();
      this._appModel.checkForEntry();
    },

    _addListeners: function() {
      var _this = this;

      if(!this._fbModel.isAuthorised()) {
        $scope.$watch('fbModel.state', function(newvalue) {
          if (!angular.isDefined(newvalue)) return;
          _this._fetchUserInfo();
        });
      }
      $scope.$watch('appModel.friends', function(newvalue) {
        if(!angular.isDefined(newvalue)) return;
        log('friends updated', newvalue);
      });
    },

    toString: function() {
      return 'SelectionScreenController';
    }
  };


  SelectionScreenController.$inject = [
    '$scope', '$timeout', '$element', 'Config',
    'FBModel', 'AppModel', 'Metrics'
  ];
  angular.module('App').controller(
    'SelectionScreenController', SelectionScreenController
  );

})();
