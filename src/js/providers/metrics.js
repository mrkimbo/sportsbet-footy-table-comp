/**
 * Created with PhpStorm.
 * User: kimh
 * Date: 16/07/14
 * Time: 10:25 AM
 */

/* global angular, log, Enabler */

angular.module('App').service('Metrics',function(Config){

  'use strict';

  this._impressions = {};

  /**
   * Retrieve number of times a counter has been fired.
   * @param {String} type
   * @returns {number}
   */
  this.getImpressionCount = function(type) {
    return this._impressions[type] || 0;
  };

  /**
   * Dispatch GA event.
   * @param {String} type
   */
  this.sendCounter = function(type, maxImpressions) {
    // suppress unwanted counters //
    /*if(this.getImpressionCount(type) >= maxImpressions){
      return;
    }*/

    // log impression //
    this._impressions[type] = (this._impressions[type]||0)+1;
  };

  this.toString = function() {
    return 'Metrics';
  };

});