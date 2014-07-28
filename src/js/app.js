
/* global angular */

var app;

app = angular.module('App', ['ngTouch', 'taiPlaceholder']).config(
  function($logProvider/*, $routeProvider*/) {
    'use strict';

    $logProvider.debugEnabled(!!window.DEBUG);

    // in case mobile/desktop versions differ:
    /*$routeProvider.when('/edit', {
      templateUrl: 'views/main.html',
      controller: 'MainController'
    }).otherwise({
      redirectTo: '/edit'
    });*/

  }
);
