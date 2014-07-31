/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 11:21
 */

/* global utils, log, angular, TweenLite, Quad */

(function() {

  'use strict';

  var Config, $timeout, $scope, $rootScope;

  function LandingScreenController(
    _$scope, $element, _$timeout, _Config, FBModel, AppModel,
    Metrics, _$rootScope
    ) {

    // globals:
    Config = _Config;
    $scope = _$scope;
    $timeout = _$timeout;
    $rootScope = _$rootScope;

    // class props:
    this._el = $element;
    this._appModel = AppModel;
    this._fbModel = FBModel;
    this._enterBtnClicked = false;
    this._unbinders = {};

    // scope refs:
    $scope.enterApp = angular.bind(this, this.onEnterBtnClick);

    this.init();
  }

  LandingScreenController.prototype = {

    init: function() {
      log(this + '::init() - fb state: ' + this._fbModel.state);

      this._getElements();
      this._addListeners();

      // check fb model not already intialised:
      if(this._fbModel.state !== Config.State.FB.NOT_SET) {
        this._onFBStatusChanged();
      }

      if(!$scope.ok) {
        this._onAbort();
      }
    },

    _getElements: function() {
      // store references to view elements
      this._enterBtn = angular.element(this._el[0].querySelector('.button'));
      this._footer = this._el[0].querySelector('.footer');
    },

    _addListeners: function() {
      // watch facebook user state and fb basic info:
      log(this + '::addListeners()');

      this._unbinders.state = $scope.$watch(
        'fbModel.state', angular.bind(this, this._onFBStatusChanged)
      );
      this._unbinders.userInfo = $scope.$watch(
        'fbModel.userInfo', angular.bind(this, this._onFBStatusChanged)
      );
      $scope.$watch('windowWidth', angular.bind(this, this._onResize));
      $scope.$watch('windowHeight', angular.bind(this, this._onResize));
    },

    _onAbort: function() {
      log(this + '::abort()');
      this._enterBtn.toggleClass('disabled', true);

      // unregister watchers:
      this._unbinders.state();
      this._unbinders.userInfo();
    },

    /**
     * Handle window resize events:
     * @private
     */
    _onResize: function() {
      this._footer.style.height = $scope.windowHeight -
        utils.getElementOffset(this._footer).top + 'px';
    },

    /**
     * Handle changed in user's Facebook status or basic info load:
     * @private
     */
    _onFBStatusChanged: function() {
      log(this + '::_onFBStatusChanged(' + this._fbModel.state + ')');

      if(this._fbModel.isAuthorised() && this._enterBtnClicked) {
        this._showSelectionScreen();
      } else {
        this._updateEnterBtn();
      }
    },

    /**
     * Update view elements as per user state:
     * @param ready
     * @private
     */
    _updateEnterBtn: function() {
      //log('this.updateEnterBtn()');
      if(!$scope.ok) return;

      var ready = true;
      if(this._fbModel.isAuthorised()) {
        ready = this._fbModel.userInfo !== null;
      } else {
        ready = this._fbModel.state !== Config.State.FB.NOT_SET;
      }

      this._enterBtn.text(ready ? 'GET STARTED' : 'LOADING...');
      this._enterBtn.toggleClass('disabled', !ready);
    },

    /**
     * Handle enter button clicks
     */
    onEnterBtnClick: function() {
      if(this._enterBtn.hasClass('disabled')) return;
      this._enterBtnClicked = true;

      if(this._fbModel.isAuthorised()) {
        this._showSelectionScreen();
      } else {
        this._fbModel.login();
      }
    },

    /**
     * Exit to selection screen:
     * @private
     */
    _showSelectionScreen: function() {
      //log(this + '::showSelectionScreen()');
      // pre-populate entry form with FB details:
      this._appModel.applyFBInfo(this._fbModel.userInfo);
      this._appModel.viewState = Config.State.Screen.SELECTION;
    },

    toString: function() {
      return 'LandingScreenController';
    }

  };

  LandingScreenController.$inject = [
    '$scope', '$element', '$timeout',
    'Config', 'FBModel',  'AppModel',
    'Metrics', '$rootScope'
  ];
  angular.module('App').controller(
    'LandingScreenController', LandingScreenController
  );

})();
