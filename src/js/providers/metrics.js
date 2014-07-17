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
    }

    //log(this + '::sendCounter(' + type + ')');
    switch(type){
    case this.COUNTERS.MADE_SELECTION:
      Enabler.counter('Selection: Single',false);
      break;

    case this.COUNTERS.MADE_MULTIBET:
      Enabler.counter('Selection: Multibet',false);
      break;

    case this.COUNTERS.ADDED_STAKE:
      Enabler.counter('Stake: Changed',false);
      break;

    case this.COUNTERS.EXIT_NO_SELECTION:
      Enabler.counter('Session: No selection',false);
      break;
     getLoginStatus
    case this.COUNTERS.EXIT_SINGLE_SELECTION:
      Enabler.counter('Session: Single selection',false);
      break;

    case this.COUNTERS.EXIT_MULTI_SELECTION:
      Enabler.counter('Session: Multibet',false);
      break;
    }*/

    // log impression //
    this._impressions[type] = (this._impressions[type]||0)+1;
  };

  this.toString = function() {
    return 'Metrics';
  };

});