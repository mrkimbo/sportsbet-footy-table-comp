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
    test  : '604792542973649',
    live  : '604289759690594',
    sbPage: '113208555377897'
  },

  TestEntry: {
    first_name: 'teste',
    last_name : 'pok',
    phone     : '999',
    state     : 'VIC',
    email     : 'kim.holland@sportsbet.com.au'
  },

  State: {

    Screen: {
      LANDING     : 'html/landing.html',
      SELECTION   : 'html/selection.html',
      CONFIRMATION: 'html/confirm.html'
    },

    FB: {
      NOT_SET : -1,
      UNKNOWN : 0,
      FB_AUTH : 1,
      APP_AUTH: 2
    }
  },

  UserState: {
    IDLE    : 'UserState:Idle',
    ACTIVE  : 'UserState:Active'
  },

  Event: {
    AppModel: {
      UPDATE        : 'Event:AppModel:Update'
    },
    FBModel: {
      READY         : 'Event:Facebook:Ready',
      STATUS_CHANGED: 'Event:Facebook:StatusChanged',
      UPDATE        : 'Event:FBModel:Update'
    }
  }

});