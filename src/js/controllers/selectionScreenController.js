/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 11:23
 */

/* global utils, log, angular, TweenLite, Quad */

(function() {

  'use strict';

  var $scope, $timeout, $window, Config;

  function SelectionScreenController(
    _$scope, _$timeout, _$window, $element, _Config, FBModel, AppModel, Metrics) {

    // globals:
    Config = _Config;
    $scope = _$scope;
    $timeout = _$timeout;
    $window = _$window;

    // class props:
    this._el = $element;
    this._appModel = AppModel;
    this._fbModel = FBModel;

    // scope props:
    $scope.friendFilter = '';
    $scope.filteredFriends = [];
    $scope.friendListHeight = 0;
    $scope.clearFilter = function() {
      $scope.friendFilter = '';
    };

    // scope methods:
    $scope.getSeatImage = angular.bind(this, this.getSeatImage);
    $scope.seatTaken = angular.bind(this, this.seatTaken);
    $scope.tableIsFull = angular.bind(this, this.tableIsFull);
    $scope.toggleFriend = angular.bind(this, this.toggleFriend);
    $scope.clearSeat = angular.bind(this, this.clearSeat);
    $scope.isFriendSelected = angular.bind(this, this.isFriendSelected);
    $scope.focusInput = angular.bind(this, this.focusInput);

    this.init();
    this._onResize();
  }

  SelectionScreenController.prototype = {

    init: function() {
      log(this + '::init()');
      this._getElements();
      this._addListeners();

      // Check user is logged in and has connected:
      if(!this._fbModel.isAuthorised()) {
        this._showLandingScreen();
      } else {
        this._fbModel.fetchUserInfo();
      }
    },

    _getElements: function() {
      //log(this + '::getElements()');
      this._inputField = this._el.find('input')[0];
      this._friendList = this._el.find('ul').parent()[0];
    },

    _addListeners: function() {
      var _this = this;

      $scope.$watch('fbModel.userInfo.profileImg', function(newvalue) {
        if(!angular.isDefined(newvalue)) return;
        _this._appModel.selections[4] = {
          name: _this._fbModel.userInfo.name,
          img: newvalue
        };
      });
      $scope.$watch('fbModel.friends', function(newvalue) {
        if(!angular.isDefined(newvalue)) return;
        //log('friends updated', newvalue);
        _this._applyFriendFilter();
        _this._onResize();
      });
      $scope.$watch('friendFilter', function(newvalue) {
        _this._applyFriendFilter();
      });
      $scope.$watchCollection('appModel.selections', function(newvalue) {
        _this._syncSelections();
      });

      $scope.$watch('windowWidth', angular.bind(this, this._onResize));
      $scope.$watch('windowHeight', angular.bind(this, this._onResize));
    },

    /**
     * Filter friend list based on input
     * @private
     */
    _applyFriendFilter: function() {
      //log(this + '::applyFriendFilter()');
      $scope.filteredFriends.length = 0;
      var input = ($scope.friendFilter||'').toLowerCase();
      angular.forEach(this._fbModel.friends, function(friend) {
        if(input === '' || friend.name.toLowerCase().indexOf(input) === 0) {
          $scope.filteredFriends.push(friend);
        }
      });
      //log($scope.filteredFriends);
    },

    /**
     * Triggered on selections change - ensure friend list and slot are in sync
     * @private
     */
    _syncSelections: function() {
      //log(this + '::syncSelections', this._appModel.selections);
    },

    /**
     * Handle window resize events:
     * @private
     */
    _onResize: function() {
      $scope.friendListHeight = $scope.windowHeight -
        utils.getElementOffset(this._friendList).top;
    },

    /**
     * User not authorised to be here - exit to landing page:
     * @private
     */
    _showLandingScreen: function() {
      this._appModel.viewState = Config.State.Screen.LANDING;
    },

    focusInput: function() {
      this._inputField.focus();
    },

    /**
     * Check if friend is selected (from friend-list):
     * @param {String} id
     * @return {boolean}
     */
    isFriendSelected: function(id) {
      for(var i=0; i<this._appModel.selections.length; i++) {
        if(!angular.isDefined(this._appModel.selections[i])) continue;
        if(this._appModel.selections[i].id === id) {
          return true;
        }
      }
      return false;
    },

    /**
     * Toggle selected state of friend (from friend-list):
     * @param {Object} friend
     */
    toggleFriend: function(friend) {
      this.isFriendSelected(friend.id) ?
        this._appModel.deselectFriend(friend) :
        this._appModel.selectFriend(friend);
    },

    /**
     * Retrieve image for slot.
     * @param {number} seat_idx
     * @return {string}
     */
    getSeatImage: function(seat_idx) {
      var unselectedImg = 'img/unselected.png';
      if(seat_idx === 4) {
        return this._fbModel.userInfo && this._fbModel.userInfo.profileImg ?
          this._fbModel.userInfo.profileImg :
          unselectedImg;
      }

      return this.seatTaken(seat_idx) ?
        this._appModel.selections[seat_idx].img :
        unselectedImg;
    },

    /**
     * Check if slot is empty:
     * @param {number} seat_idx
     * @return {boolean}
     */
    seatTaken: function(seat_idx) {
      return angular.isDefined(this._appModel.selections[seat_idx]);
    },

    /**
     * Clear a seat at the table:
     * @param {number} seat_idx
     */
    clearSeat: function(seat_idx) {
      delete this._appModel.selections[seat_idx];
    },

    tableIsFull: function() {
      for(var i=0; i<this._appModel.selections.length; i++) {
        if(!this.seatTaken(i)) return false;
      }
      return true;
    },

    toString: function() {
      return 'SelectionScreenController';
    }
  };


  SelectionScreenController.$inject = [
    '$scope', '$timeout', '$window', '$element',
    'Config', 'FBModel', 'AppModel', 'Metrics'
  ];
  angular.module('App').controller(
    'SelectionScreenController', SelectionScreenController
  );

})();
