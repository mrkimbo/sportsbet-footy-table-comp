/**
 * Created with WebStorm.
 * User: kimh
 * Date: 16/07/2014
 * Time: 17:01
 */

/* global angular, log */

angular.module('App').service('APIService', function($http, Config) {

  'use strict';

  var config = {
    url: Config.API,
    method: 'POST',
    responseType: 'json'
  };

  this.apiSuccessHandler = null;
  this.apiErrorHandler = null;

  /**
   * Save an entry to the db.
   * Don't need to specify insert/update as backend automatically checks
   * for pre-existing entry.
   */
  this.save = function(entry) {
    log(this + '::save()');

    /*$http.post(angular.extend(config, {
      data: {
        action: 'retrieve',

      }
    }))
      .success(angular.bind(this, _onAPISuccess, 'retrieve'))
      .error(angular.bind(this, _onAPIError, 'retrieve'));*/
  };

  this.checkForEntry = function(fb_id) {
    log(this + '::checkUserEntries()');

    $http(angular.extend(config, { data: { action: 'retrieve' } }))
      .success(angular.bind(this, _onAPISuccess, 'retrieve'))
      .error(angular.bind(this, _onAPIError, 'retrieve'));
  };


  this.toString = function() {
    return 'APIService';
  };


  function _onAPISuccess(type, data) {
    this.apiSuccessHandler.apply(null, arguments);
  }
  function _onAPIError(type, data) {
    this.apiErrorHandler.apply(null, arguments);
  }

});
