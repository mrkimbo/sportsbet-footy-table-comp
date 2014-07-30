/**
 * Created with WebStorm.
 * User: kimh
 * Date: 25/07/2014
 * Time: 15:14
 */

/* global log, angular */

(function() {

  'use strict';

  var $scope, Config;

  var EntryForm = function(_$scope, _Config, $element, AppModel, FBModel) {

    // globals:
    Config = _Config;
    $scope = _$scope;

    // class props:
    this._el = $element;
    this._appModel = AppModel;
    this._fbModel = FBModel;

    // scope props:
    $scope.termsAccept = false;
    $scope.ageAccept = true;

    // scope methods:
    $scope.isEntryComplete = angular.bind(this, this.isEntryComplete);
    $scope.submitEntry = angular.bind(this, this.submitEntry);

    this.init();
  };

  EntryForm.prototype = {

    init: function() {
      this._getElements();
      this._addListeners();
    },

    _getElements: function() {
      this._submitBtn = angular.element(this._el[0].querySelector('.button'));
    },

    _addListeners: function() {
      var _this = this;

      // ToDo: Highlight errors on field blur

      /*$scope.$watch(function() {
        return $scope.tableIsFull();
      }, function(newvalue) {
        if(!angular.isDefined(newvalue)) return;
        log('tableisFull(): ' + newvalue);

      });*/

      $scope.$on(
        Config.Event.FB_MODEL_UPDATED,
        angular.bind(this, this._onFBModelUpdated)
      );

    },

    /**
     * Check if we have a complete entry
     * @return {boolean}
     */
    isEntryComplete: function() {
      return $scope.entryForm.$valid &&
        $scope.ageAccept &&
        $scope.termsAccept &&
        this._appModel.entryComplete() &&
        this._fbModel.hasLike;
    },

    /**
     * Request extended permissions if required and submit entry
     */
    submitEntry: function() {
      if (this._submitBtn.hasClass('disabled')) return;
      log(this + '::submitEntry()');

      if(this._fbModel.canPost) {
        this._appModel.save();
      } else {
        this._fbModel.requestPublishPerms();
      }
    },

    /**
     * Watcher for fbModel.canPost
     * @param {boolean=} newvalue
     * @private
     */
    _onFBModelUpdated: function(evt, type) {
      //log(this + '::onFBModelUpdated(' + type + ')',arguments);
      if(type === 'perms') {
        if(this.isEntryComplete()) {
          this._appModel.save();
        }
      }
    },

    /**
     * Class identifier
     * @return {string}
     */
    toString: function() {
      return 'EntryForm';
    }

  };


  EntryForm.$inject = [
    '$scope', 'Config', '$element', 'AppModel', 'FBModel'
  ];
  angular.module('App').controller('EntryForm', EntryForm);

})();
