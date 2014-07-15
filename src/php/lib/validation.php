<?

function validateParams($params) {
  // check non-empty:
  foreach($params as $name => $val) {
    if(isEmpty($val)) {
      error(4, 'Missing parameter {'.$name.'}');
    }
  }

  /*// check id:
  if(!filter_var($params['fb_id'], FILTER_VALIDATE_INT)) {
    error(1, 'Param {fb_id} is not a valid integer');
  }

  // first_name, last_name:
  if(!isValidString($params['first_name'], 2)) {
    error(1, 'Param {first_name} is not a valid string of more than 2 chars');
  }
  if(!isValidString($params['last_name'], 2)) {
    error(1, 'Param {last_name} is not a valid string of more than 2 chars');
  }

  // phone:
  if(!isValidPhone($params['phone'])) {
    error(1, 'Param {phone} is not a valid phone input');
  }

  // Check state:
  if(!isValidState($params['state'])) {
    error(1, 'Param {state} is not a valid state');
  }

  // date_of_birth:
  if(!isValidDate($params['date_of_birth'])) {
    error(1, 'Param {date_of_birth} is not a valid date or before 1996');
  }

  // check entries are all ints:
  //print str_replace(',','',$params['entry'])."<br/>";
  if(!filter_var(str_replace(',','',$params['entry']), FILTER_VALIDATE_INT)) {
    error(1, 'Param {entry} contains non-numeric values');
  }

  // check entry count:
  $items = explode(',', $params['entry']);
  //print count($items).' entry items found';
  if(count($items) != 10) {
    error(1, 'Param {entry} contains less or greater than 10 values');
  }

  // check email:
  if(!filter_var($params['email'], FILTER_VALIDATE_EMAIL)){
    error(1, 'Param {email} is not a valid email address');
  }*/
}

// test for empty after removing non-word chars:
function isEmpty($val) {
  return empty(preg_replace('/\W/','',$val));
}

// test for min chars after removing non-word chars:
function isValidString($val, $minChars) {
  return count(preg_replace('/\W/','',$val) >= $minChars);
}

$states = array('VIC','SA','WA','NSW','NT','ACT');
function isValidState($val) {
  global $states;
  return in_array($val,$states);
}

// Expect format: DD/MM/YYYY
function isValidDate($val) {
  $n = preg_replace('/[^0-9]+/','',$val);
  $m = substr($n,2,2);
  $d = substr($n,0,2);
  $y = substr($n,4);
  debug('isValidDate',"$val > D:$d, M:$m, Y:$y");
  return checkdate($m, $d, $y) && $y >= 1996;
}

// Test for min phone number length (AU land-line: 8digits)
function isValidPhone($val) {
  //debug('isValidPhone',preg_replace('/[^0-9]+/','',$val));
  return count(preg_replace('/[^0-9]+/','',$val) >= 8);
}

?>