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
    email     : 'kim.holland@sportsbet.com.au'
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
    APP_ABORT         : 'App:Abort',
    ALERT_SHOW        : 'Alert:Show',
    ALERT_HIDE        : 'Alert:Hide',
    FB_MODEL_UPDATED  : 'FBModel:Updated'
  },

  Messages: {

    ALERT_FATAL: {
      title: 'Doh!',
      message: 'Well that was odd...<br/>Sorry about the technical hitch. ' +
      'Click OK and we\'ll have another go!',
      buttonLabel: 'OK'
    },
    ALERT_BROWSER: {
      title: 'Your browser is older than The Foss',
      message: 'Enter the draw by ugrading to the latest version',
      buttonLabel: 'UPGRADE'
    },
    ALERT_SELECTIONS: {
      title: 'Too many invites',
      message: 'Two\'s company, three\'s a crowd,<br/>' +
        'ten\'s a table!<br/>Remove someone to add another.',
      buttonLabel: 'OK'
    },
    ALERT_SUBMIT: {
      title: 'Submitting Entry',
      message: 'Please wait while we save your entry'
    },

    VALIDATION: {
      first_name  : 'First Name is empty or too short',
      last_name   : 'Last Name is empty or too short',
      email       : 'Please check your email address',
      state       : 'Please select a state from the list',
      phone       : 'Please check the phone number (numbers, dashes and spaces only)',
      checkboxes  : 'You must accept the terms and confirm your age',
      like        : 'Click the like button to complete the entry',
      default     : 'Please check the highlighted fields above'
    }

  }

});