/**
 * Created with WebStorm.
 * User: kimh
 * Date: 26/07/2014
 * Time: 17:32
 */

/* global angular, log */

(function() {

  'use strict';

  angular.module('App').directive('toggleClass', function() {

    return {

      restrict: 'A',
      scope: {},
      link: function(scope, element, attrs) {

        var cls = attrs.toggleClass;
        scope.on = element.hasClass(cls);

        element.on('click', function() {
          scope.on = !scope.on;
          element.toggleClass(cls, scope.on);
        });
      }

    };

  });

})();
