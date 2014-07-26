/**
 * Created with WebStorm.
 * User: kimh
 * Date: 16/07/2014
 * Time: 17:01
 */

/* global angular, log */

angular.module('App').service('APIService', function(
  $rootScope, $q, $http, Config) {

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
   * @param {Object} entry
   */
  this.save = function(entry, images) {
    log(this + '::save()');

    $q.all(
      $http(createPayload('insert', entry)),
      $http(createPayload('image', { 'avatars': images }))
    ).then(
      function(results) {
        log('all complete');
      }
    );

    /*$http(createPayload('insert', entry))
      .success(angular.bind(this, _onAPISuccess, 'retrieve'))
      .error(angular.bind(this, _onAPIError, 'retrieve'));

    $http(createPayload('image', images))
      .success(angular.bind(this, _onAPISuccess, 'retrieve'))
      .error(angular.bind(this, _onAPIError, 'retrieve'));*/

  };

  /**
   * Queries DB for pre-existing entry for current user
   */
  this.checkForEntry = function() {
    log(this + '::checkUserEntries()');

    $http(createPayload('retrieve'))
      .success(angular.bind(this, _onAPISuccess, 'retrieve'))
      .error(angular.bind(this, _onAPIError, 'retrieve'));
  };

  /**
   * Class identifier
   * @return {string}
   */
  this.toString = function() {
    return 'APIService';
  };


  // --------------------------- PRIVATE HELPERS ---------------------------- //
  /**
   * Wrap action and data in 'data' object for posting to API
   * @param {string} action
   * @param {Object?} data
   * @return {Object}
   */
  function createPayload(action, data) {
    return angular.extend(config, {
      data: angular.extend(data||{}, { 'action': action })
    });
  }

  /**
   * Handle API response.
   * Executed in APIService scope.
   * @param {string} type
   * @param {Object} data
   * @private
   */
  function _onAPISuccess(type, data) {
    this.apiSuccessHandler.apply(null, arguments);
    $rootScope.$digest();
  }

  /**
   * Handle errors returned from calling the API.
   * Executed in APIService scope.
   * @param {string} type
   * @param {Object} data
   * @private
   */
  function _onAPIError(type, data) {
    this.apiErrorHandler.apply(null, arguments);
    $rootScope.$digest();
  }

});
