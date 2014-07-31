/**
 * Created with PhpStorm.
 * User: kimh
 * Date: 16/07/14
 * Time: 10:15 AM
 */

 /* global angular, utils, log */

(function() {
  'use strict';

  var $rootScope, $scope, Config;


  function MainController(
    _$scope, _$rootScope, $element, $timeout, _Config, AppModel, FBModel) {

    // globals:
    Config    = _Config;
    $scope    = _$scope;
    $rootScope = _$rootScope;

    // class props:
    this._el  = $element;

    // scope props:
    $scope.ok = true;

    // scope refs:
    $scope.fbModel = this._fbModel = FBModel;
    $scope.appModel = this._appModel = AppModel;
    $scope.getCurrentScreen = angular.bind(this,this.getCurrentScreen);

    // wait for all directives to complete initialisation:
    $rootScope.$watch('ready', angular.bind(this, this.init));
  }

  MainController.prototype = {

    /**
     * Initialise class
     */
    init: function(ready) {
      if(!ready) return;
      log(this + '::init()');

      if(!this._browserIsOK()) {
        $scope.ok = false;
        $rootScope.$broadcast(Config.Event.ALERT_SHOW, {
          title: 'Your browser is older than The Foss',
          message: 'Enter the draw by ugrading to the latest version',
          state: 'button',
          buttonLabel: 'UPGRADE',
          image: 'img/wheelchair.png',
          action: 'upgrade'
        });
      }

      this._addListeners();

      this._fbModel.init(
        Config.DEBUG ? Config.ID.test : Config.ID.live
      );
    },

    /**
     * Check browser meets minimum requirements
     * TEST: has querySelector
     * TEST: >= IE9
     * @private
     */
    _browserIsOK: function() {
      return Element.prototype.hasOwnProperty('querySelector') &&
        utils.gteIE9();
    },

    /**
     * Setup event listeners
     * @private
     */
    _addListeners: function() {
      var _this = this;

      // copy access token info appModel:
      $scope.$watch('fbModel.auth', function(newvalue) {
        if(!newvalue) return;
        _this._appModel.setAuth(newvalue);
      });

      // watch for authentication/fatal errors:
      $scope.$on(Config.Event.APP_ERROR, function() {
        $rootScope.$broadcast(Config.Event.ALERT_SHOW, {
          title: 'Doh!',
          message: 'Well that was odd...<br/>' +
            'Sorry about the technical hitch. ' +
            'Click OK and we\'ll have another go!',
          state: 'button',
          action: 'reload'
        });
      });
    },

    /**
     * return currentScreen
     * @return {string}
     */
    getCurrentScreen: function() {
      return this._appModel.viewState;
    },

    /**
     * Class identifier
     * @return {string}
     */
    toString: function() {
      return 'MainController';
    }
  };

  MainController.$inject = [
    '$scope', '$rootScope', '$element', '$timeout',
    'Config', 'AppModel', 'FBModel'
  ];
  angular.module('App').controller('MainController', MainController);

})();
