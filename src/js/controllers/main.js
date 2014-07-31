/**
 * Created with PhpStorm.
 * User: kimh
 * Date: 16/07/14
 * Time: 10:15 AM
 */

 /* global log, angular */

(function() {
  'use strict';

  var $rootScope, $scope, Config;


  function Controller(
    _$scope, _$rootScope, $element, _Config, AppModel, FBModel) {

    // globals:
    Config    = _Config;
    $scope    = _$scope;
    $rootScope = _$rootScope;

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
      this._addListeners();

      this._fbModel.init(
        Config.DEBUG ? Config.ID.test : Config.ID.live
      );
    },

    _addListeners: function() {
      var _this = this;

      // copy access token info appModel:
      $scope.$watch('fbModel.auth', function(newvalue) {
        if(!newvalue) return;
        _this._appModel.setAuth(newvalue);
      });

      // watch for authentication/fatal errors:
      $scope.$on(Config.Event.FATAL_ERROR, function() {
        $rootScope.$broadcast(Config.Event.ALERT_SHOW, {
          title: 'Doh!',
          message: 'Well that was odd...<br/>' +
            'Not sure what happened, but click OK and we\'ll have another go!',
          state: 'button',
          action: 'reload'
        });
      });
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
    '$scope', '$rootScope', '$element',
    'Config', 'AppModel', 'FBModel'
  ];
  angular.module('App').controller('MainController', Controller);

})();
