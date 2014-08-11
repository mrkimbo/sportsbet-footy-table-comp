/**
 * Created with WebStorm.
 * User: kimh
 * Date: 7/08/2014
 * Time: 10:16
 */

/* global angular, log */

(function() {

  'use strict';

  // Reasonably pointless directive, but good to practise....
  angular.module('App').directive('permit', function(Config) {

    return {

      restrict: 'A',
      template: '<p class="permit"></p>',
      replace: true,

      link: function(scope, element) {

        element.text(Config.Messages.PERMIT);

      }

    };


  });

})();