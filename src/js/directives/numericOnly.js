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

        // allow numbers only:
        var regex = /[0-9]/;
        element.bind('keypress', onKeyPress);

        /**
         * Disallow invalid character input
         * @param evt
         * @return {boolean}
         */
        function onKeyPress(evt) {
          //log('numericOnly::change()', evt);
          if(!regex.test(String.fromCharCode(evt.keyCode))) {
            evt.preventDefault();
            return false;
          }
        }
      }

    };

  });

})();
