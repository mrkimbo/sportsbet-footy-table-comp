/**
 * Created with WebStorm.
 * User: kimh
 * Date: 4/08/2014
 * Time: 14:45
 */

/* global angular */

(function() {

  'use strict';

  angular.module('App').directive('numericOnly', function($window) {

    return {

      restrict: 'A',
      scope: {
      },

      link: function(scope, element, attrs) {

        // allow numbers, dashes and spaces only:
        var regex = /[0-9\s-]/;

        //log(scope.restrictChars);

        element.bind('keypress', function(evt) {
          //log('numericOnly::change()', evt);
          if(!regex.test(String.fromCharCode(evt.keyCode))) {
            evt.preventDefault();
            return false;
          }
        });
      }

    };

  });

})();
