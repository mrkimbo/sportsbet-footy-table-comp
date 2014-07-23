/**
 * Created with PhpStorm.
 * User: kimh
 * Date: 16/07/14
 * Time: 10:15 AM
 */

 /* global log, angular */

(function() {
  'use strict';

  var Config, $timeout;


  function Controller($scope, $element, _$timeout, _Config, AppModel, FBModel) {

    // globals:
    Config    = _Config;
    $timeout  = _$timeout;

    // class props:
    this._el  = $element;

    // scope refs:
    $scope.fbModel = this._fbModel = FBModel;
    $scope.appModel = this._appModel = AppModel;
    $scope.getCurrentScreen = angular.bind(this,this.getCurrentScreen);

    this.init();
  }

  Controller.prototype = {

    init: function() {
      this._fbModel.init(
        Config.DEBUG ? Config.ID.test : Config.ID.live
      );
    },

    showScreen: function(screen) {
      log(this + '::showScreen(' + screen + ')');
      this._appModel.currentScreen = screen;
    },

    getCurrentScreen: function() {
      return this._appModel.viewState;
    },

    toString: function() {
      return 'MainController';
    }
  };

  Controller.$inject = [
    '$scope', '$element', '$timeout',
    'Config', 'AppModel', 'FBModel'
  ];
  angular.module('App').controller('MainController', Controller);

})();
