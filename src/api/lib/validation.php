<?
/**
 Error Codes:
  0 - OK
  1 - Auth Error
  2 - SQL Error
  3 - Security Error
  4 - Missing Info
*/

function competitionIsClosed() {
  $entryCloseDate = new DateTime('2014-09-17 12:00:00');
  $diff = $entryCloseDate->diff(new DateTime('now'));
  //print_r($diff);
  return $diff->invert === 0;
}

function validate($name, $value) {
  global $paramValidations;

  // all fields are mandatory:
  if(isEmpty($value)) {
    error(4, "Param {$name} is undefined");
    return $value;
  }

  switch($name) {
    case 'first_name':
      if(!isValidString($value, 2)) {
        error(4, "Param {$name} is not a valid string of 2 or more chars");
      }
      break;

    case 'last_name':
      if(!isValidString($value, 2)) {
        error(4, "Param {$name} is not a valid string of 2 or more chars");
      }
      break;

    case 'phone':
      if(!isValidPhone($value)) {
        error(4, "Param {$name} is not a valid phone input");
      }
      break;

    case 'state':
      $value = strtoupper($value);
      if(!isValidState($value)) {
        error(4, "Param {$name} is not a valid state");
      }
      break;

    case 'email':
      if(!filter_var($value, FILTER_VALIDATE_EMAIL)){
        error(4, "Param {$name} is not a valid email address");
      }
      break;

    case 'selections':
      // check entries are all ints and has at least 10 selections:
      if(!isValidEntry($value)) {
        error(4, "Param {$name} is not a valid email, numeric entry of at least 10 items");
      }
      break;

    case 'avatars':
      break;

    // unknown parameter:
    default:
      error(4, "unknown parameter {$name}");
  }

  return $value;
}

// test for empty after removing non-word chars:
function isEmpty($val) {
  return empty(preg_replace('/\W/','',$val));
}

// test for min chars after removing non-word chars:
function isValidString($val, $minChars) {
  return strlen(preg_replace('/\W/','',$val)) >= $minChars;
}

$states = array('VIC','SA','WA','NSW','NT','ACT');
function isValidState($val) {
  global $states;
  return in_array($val,$states);
}

// Test for min phone number length (AU land-line: 8digits)
function isValidPhone($val) {
  return isNumeric($val) && strlen($val) >= 8;
}

function isNumeric($val) {
  //debug('isNumeric',array($val,preg_replace('/[^0-9]/', '', $val)));
  return preg_replace('/[^0-9]/', '', $val) == $val;
}

// check entries are all ints and there are 10 of them.
function isValidEntry($val) {
  return isNumeric(preg_replace('/,/','',$val)) && count(explode(',', $val)) == 10;
}

function isValidURL($val) {
  return filter_var($val, FILTER_VALIDATE_URL);
}

?>