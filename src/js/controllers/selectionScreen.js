/**
 * Created with WebStorm.
 * User: kimh
 * Date: 17/07/2014
 * Time: 11:23
 */

/* global utils, log, angular, FB, TweenLite, Quad */

(function() {

  'use strict';

  var $scope, $timeout, $window, Config;

  function SelectionScreenController(
    _$scope, _$timeout, _$window, $element, _Config,
    FBModel, AppModel, Metrics) {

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
    $scope.formHeight = 0;
    $scope.friendListIsVisible = true;
    $scope.formIsVisible = false;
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
    $scope.showEntryForm = angular.bind(this, this.showEntryForm);
    $scope.tableIsFull = angular.bind(
      this._appModel, this._appModel.tableIsFull
    );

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
      this._centerBar = this._el[0].querySelector('.center-bar');
    },

    _addListeners: function() {
      var _this = this;

      $scope.$watch('fbModel.userInfo.profileImg', function(newvalue) {
        if(!angular.isDefined(newvalue)) return;
        // Fill user seat:
        _this._appModel.selections[4] = {
          name: _this._fbModel.userInfo.name,
          img: newvalue
        };
      });
      $scope.$watch(
        'fbModel.friends', angular.bind(this, this._onFriendsListPopulated)
      );
      $scope.$watch(
        'friendFilter', angular.bind(this, this._applyFriendFilter)
      );

      $scope.$watch('windowWidth', angular.bind(this, this._onResize));
      $scope.$watch('windowHeight', angular.bind(this, this._onResize));

      // when entry form content loaded, store element refs:
      $scope.$on('$includeContentLoaded', angular.bind(this, function() {
        this._form = this._el[0].querySelector('#entry-form');
      }));

      $scope.$watch(
        function(){ return $scope.tableIsFull(); },
        angular.bind(this, this.hideEntryForm)
      );
    },

    _autoFill: function() {
      while(!this.tableIsFull()) {
        this.toggleFriend(this._fbModel.friends[
          Math.floor(Math.random()*this._fbModel.friends.length)
        ]);
      }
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

    _onFriendsListPopulated: function(newvalue) {
      if(!newvalue) return;

      this._applyFriendFilter();
      this._onResize();

      // DEV //
      this._autoFill();
    },

    /**
     * Handle window resize events:
     * @private
     */
    _onResize: function() {
      $scope.friendListHeight = $scope.windowHeight -
        utils.getElementOffset(this._friendList).top;

      $scope.formHeight = $scope.windowHeight -
        utils.getElementOffset(this._centerBar).top;
    },

    /**
     * User not authorised to be here - exit to landing page:
     * @private
     */
    _showLandingScreen: function() {
      this._appModel.viewState = Config.State.Screen.LANDING;
    },

    showEntryForm: function(evt) {
      log(this + '::showEntryForm()');
      if(!evt || (/disabled/).test(evt.target.className)) return;

      // ToDo: Ensure form scrolls back to top when re-shown
      // ToDo: Prevent scroll bars when showing/hiding form

      $scope.formIsVisible = true;

      // wrap in timeout as scrolltop will only work if content is displayed.
      $timeout(
        angular.bind(this, function() {
          this._form.scrollTop = 0;
          this._form.style.top = ($scope.windowHeight -
            utils.getElementOffset(this._centerBar).top) + 'px';

          // parse FBML once content is shown to avoid bug when parsing
          // hidden markup.
          FB.XFBML.parse();
        })
      );

      TweenLite.to(this._form, 0.3, {
        top: 0,
        ease: Quad.easeOut,
        onUpdate: utils.applyCSS,
        onComplete: function() {
          $scope.friendListIsVisible = false;
        }
      });
    },

    hideEntryForm: function(newvalue) {
      if(this.tableIsFull() ||
        !$scope.formIsVisible ||
        parseInt(this._form.style.top) > 0
        ) return;

      $scope.friendListIsVisible = true;
      TweenLite.to(this._form, 0.3, {
        top: $scope.windowHeight - utils.getElementOffset(this._centerBar).top,
        ease: Quad.easeOut,
        onUpdate: utils.applyCSS,
        onComplete: function() {
          $scope.formIsVisible = false;
          $scope.$apply();
        }
      });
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
