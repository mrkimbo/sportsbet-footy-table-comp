/**
 * Created with WebStorm.
 * User: kimh
 * Date: 25/07/2014
 * Time: 15:14
 */

/* global log, angular */

(function() {

  'use strict';

  var $scope, Config;

  var EntryForm = function(_$scope, _Config, $element, AppModel, FBModel) {

    // globals:
    Config = _Config;
    $scope = _$scope;

    // class props:
    this._el = $element;
    this._appModel = AppModel;
    this._fbModel = FBModel;

    // scope props:

    // scope methods:
    $scope.validateInput = angular.bind(
      this._appModel, this._appModel.validateInput
    );

    this.init();
  };

  EntryForm.prototype = {

    init: function() {
      this._getElements();
      this._addListeners();
    },

    _getElements: function() {

    },

    _addListeners: function() {
      var _this = this;

      $scope.$watch(function(){
        return $scope.tableIsFull();
      }, function(newvalue) {
        log('tableisFull(): ' + newvalue);
      });
    },

    toggleTerms: function() {
      $scope.termsVisible = !$scope.termsVisible;
    },

    toString: function() {
      return 'EntryForm';
    }

  };


  EntryForm.$inject = [
    '$scope', 'Config', '$element', 'AppModel', 'FBModel'
  ];
  angular.module('App').controller('EntryForm', EntryForm);

})();
