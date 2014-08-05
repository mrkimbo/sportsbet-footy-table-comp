/**
 * Created with JetBrains PhpStorm.
 * User: kimh
 * Date: 16/07/14
 * Time: 12:18 PM
 */

/* global angular */

angular.module('App').value('Config', {

  DEBUG: (/test/i).test(window.location.host),

  API: '/api/',

  ID: {
    test  : '616021898517380',
    live  : '604289759690594',
    sbPage: '113208555377897'
  },

  TestEntry: {
    first_name: 'teste',
    last_name : 'pok',
    phone     : '99999999',
    state     : 'VIC',
    email     : 'kim.holland@sportsbet.com.au',
    tagWhiteList: {
      'kimmy dev': true
    }
  },

  State: {

    Screen: {
      LANDING     : 'html/landing.html',
      SELECTION   : 'html/selection.html',
      CONFIRMATION: 'html/confirm.html'
    },

    FB: {
      NOT_SET   : -1,
      UNKNOWN   : 0,
      FB_AUTH   : 1,
      APP_AUTH  : 2
    }
  },

  UserState: {
    IDLE    : 'UserState:Idle',
    ACTIVE  : 'UserState:Active'
  },

  Event: {
    APP_ERROR         : 'App:AuthError',
    ALERT_SHOW        : 'Alert:Show',
    ALERT_HIDE        : 'Alert:Hide',
    FB_MODEL_UPDATED  : 'FBModel:Updated'
  },

  Messages: {

    ALERT_FATAL: {
      title: 'D\'OH!',
      message: 'Something went wrong. Give it another crack',
      buttonLabel: 'OK'
    },
    ALERT_BROWSER: {
      title: 'Your browser is older than the Foss',
      message: 'Enter the draw by ugrading to the latest version.',
      buttonLabel: 'UPGRADE'
    },
    ALERT_SELECTIONS: {
      title: 'Too many invites',
      message: 'Two\'s company, three\'s a crowd,<br/>' +
        'ten\'s a table!<br/>Remove someone to add another.',
      buttonLabel: 'OK'
    },
    ALERT_SUBMIT: {
      title: 'Submitting',
      message: 'Please wait while we enter you in the draw.'
    },

    VALIDATION: {
      first_name  : 'We need your real first name. No 1337 speak, symbols ' +
        'or nicknames.',
      last_name   : 'We need your real last name. No 1337 speak, symbols ' +
        'or nicknames.',
      email       : 'We need a real email address so we can celebrate if ' +
        'you win.',
      state       : 'Where the bloody hell are you? Select your state.',
      phone       : 'We need a real phone number so we can celebrate if ' +
        'you win.',
      checkboxes  : 'You must be 18+ and agree to our T&Cs to enter.',
      like        : 'This competition is exclusive to fans. Like us!',
      default     : 'Please review the highlighted fields.'
    }

  }

});