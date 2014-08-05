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
      scope: {},
      templateUrl: 'html/alert.html',
      replace: true,
      priority: -1000, // low priority so initialises last
      link: function(scope, element) {
        scope.isVisible = false;
        scope.onButtonClick = function() {

          scope.isVisible = false;
          switch (scope.action) {
            case 'reload':
              window.location.reload();
              break;

            case 'upgrade':
              window.location = 'http://www.browsehappy.com';
              break;
          }
        };
      },

      controller: function($scope, $element, $sce, $rootScope) {

        var msgBox = angular.element($element[0].querySelector('.msg-box'));

        // set up scope properties/event listeners
        $scope.$on(Config.Event.ALERT_SHOW, show);
        $scope.$on(Config.Event.ALERT_HIDE, hide);
        $scope.hasImage = hasImage();

        /**
         * Show the alert
         * @param {object} evt
         * @param {object} data
         */
        function show(evt, data) {
          log('Alert::show()', data);

          $scope.isVisible = true;
          $scope.title = data.title;
          $scope.message = $sce.trustAsHtml(data.message);
          $scope.buttonLabel = data.buttonLabel || 'OK';
          $scope.state = data.state;
          $scope.action = data.action;
          $scope.image = data.image;

          // ensure alert is visible:
          $window.scrollTo(0,0);

          msgBox.toggleClass('img', angular.isDefined(data.image));
        }

        /**
         * Hide the alert
         */
        function hide() {
          log('Alert::hide()');
          $scope.isVisible = false;
          delete $scope.title;
          delete $scope.message;
          delete $scope.action;
          delete $scope.image;
        }

        /**
         * Check if image is required
         * @return {boolean}
         */
        function hasImage() {
          return angular.isDefined($scope.image);
        }

      }

    };

  });

})();
