/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 11:23
 */

/* global log, angular, TweenLite, Quad */

(function() {

  'use strict';

  var $scope, Config, Metrics;
  var dependencies = ['$scope', '$element', 'Config', 'Metrics'];

  var ConfirmScreenController = function(_$scope, $element, _Config, _Metrics) {

    // No functionality required
    // globals:
    Config = _Config;
    $scope = _$scope;
    Metrics = _Metrics;

    // class props:
    this._el = $element;

    // scope props:

    // scope methods:
    $scope.promoExit = angular.bind(this, this.promoExit);

    this.init();
  };

  ConfirmScreenController.prototype = {

    init: function() {},

    _getElements: function() {},

    _addListeners: function() {},

    /**
     * Trigger promo exit and record metric
     */
    promoExit: function() {
      Metrics.trackEvent(Metrics.Event.PROMO_CLICKED);
      window.open(Config.URL.PROMO);
    },

    /**
     * Class identifier
     * @return {string}
     */
    toString: function() {
      return 'ConfirmScreenController';
    }

  };

  ConfirmScreenController.$inject = dependencies;
  angular.module('App').controller(
    'ConfirmScreenController', ConfirmScreenController
  );

})();
