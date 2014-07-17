/**
 * Created with JetBrains PhpStorm.
 * User: kimh
 * Date: 16/07/14
 * Time: 12:18 PM
 */

/* global angular */

angular.module('App').value('Config', {

  DEBUG: true,

  API: '/api/',

  ID: {
    test: '604792542973649',
    live: '604289759690594',
    sbPage: '113208555377897'
  },

  TestEntry: {
    first_name: 'teste',
    last_name: 'pok',
    phone: '999',
    state: 'VIC',
    email: 'kim.holland@sportsbet.com.au',
  },

  State: {
    LOADING:  'State:Loading',
    FALLBACK: 'State:Fallback',
    PICKER:   'State:Picker',
    OVERLAY:  'State:Overlay'
  },

  UserState: {
    IDLE:     'UserState:Idle',
    ACTIVE:   'UserState:Active'
  },

  Event: {
    FB: {
      READY: 'FB:Event:Ready'
    },

    DATA_READY:         'Event:DataReady',
    SELECTION:          'Event:Selection',
    OVERLAY_OPEN:       'Event:OverlayOpen',
    OVERLAY_CLOSE:      'Event:OverlayClose',
    INTERACTION:        'Event:Interaction',
    STATE_CHANGE:       'Event:StateChange',
    USER_STATE_CHANGE:  'Event:UserStateChange',
    IDLE_TIMEOUT:       'Event:IdleTimeout',
    SCROLL:             'Event:Scroll'
  }

});