/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 11:21
 */

/* global utils, log, angular, TweenLite, Quad */

(function() {

  'use strict';

  var Config, $timeout, $scope;

  function LandingScreenController(
    _$scope, $element, _$timeout, _Config, FBModel, AppModel, Metrics
    ) {

    // globals:
    Config = _Config;
    $scope = _$scope;
    $timeout = _$timeout;

    // class props:
    this._el = $element;
    this._appModel = AppModel;
    this._fbModel = FBModel;
    this._enterBtnClicked = false;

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
    },

    _getElements: function() {
      // store references to view elements
      this._enterBtn = this._el.find('a');
      this._footer = this._el.children()[2];
    },

    _addListeners: function() {
      // watch facebook user state:
      $scope.$watch(
        'fbModel.state',
        angular.bind(this, this._onFBStatusChanged)
      );
      $scope.$watch('windowWidth', angular.bind(this, this._onResize));
      $scope.$watch('windowHeight', angular.bind(this, this._onResize));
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
     * Handle changed in user's Facebook status:
     * @private
     */
    _onFBStatusChanged: function() {
      log(this + '::_onFBStatusChanged(' + this._fbModel.state + ')');

      if(this._fbModel.isAuthorised() && this._enterBtnClicked) {
        this._showSelectionScreen();
      } else {
        this._updateEnterBtn(true);
      }
    },

    _updateUserInfo: function() {
      log(this._fbModel.userInfo);
    },

    /**
     * Update view elements as per user state:
     * @param ready
     * @private
     */
    _updateEnterBtn: function(ready) {
      //log('this.updateEnterBtn()');
      this._enterBtn.text(ready ? 'GET STARTED' : 'LOADING...');
      this._enterBtn.toggleClass('disabled', !ready);
    },

    /**
     * Handle enter button clicks
     */
    onEnterBtnClick: function() {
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
    'Config', 'FBModel',  'AppModel', 'Metrics'
  ];
  angular.module('App').controller(
    'LandingScreenController', LandingScreenController
  );

})();
