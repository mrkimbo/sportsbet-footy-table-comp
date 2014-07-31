/**
 * Created with WebStorm.
 * User: kimh
 * Date: 29/07/2014
 * Time: 12:22
 */

/* global angular, log */

(function() {

  'use strict';

  angular.module('App').directive('alert', function($window, Config) {

    return {
      restrict: 'AE',
      scope: {

      },
      templateUrl: 'html/alert.html',
      replace: true,
      link: function(scope, element) {
      scope.isVisible = false;
      scope.onButtonClick = function() {

        scope.isVisible = false;
        switch(scope.action) {
          case 'reload':
            window.location.reload();
            break;
        }
      };
    },

    controller: function($scope, $element, $sce) {

      $scope.$on(Config.Event.ALERT_SHOW, function(evt, data) {
        log('Alert::show()', data);

        $scope.isVisible = true;
        $scope.title = data.title;
        $scope.message = $sce.trustAsHtml(data.message);
        $scope.buttonLabel = data.buttonLabel || 'OK';
        $scope.state = data.state;
        $scope.action = data.action;
      });

      $scope.$on(Config.Event.ALERT_HIDE, function(evt) {
        $scope.isVisible = false;
      });

    }
    };

    /*return function($scope) {

      $scope.onWindowResize = function() {
        $scope.windowHeight = $window.innerHeight;
        $scope.windowWidth = $window.innerWidth;
      };
      $scope.onWindowResize();

      return angular.element($window).bind('resize', function() {
        $scope.onWindowResize();
        return $scope.$apply();
      });
    };*/

  });

})();
