<?
/**
 Error Codes:
  0 - OK
  1 - Auth Error
  2 - SQL Error
  3 - Security Error
  4 - Missing Info
*/

// -------------------- INPUT PARAMETER HELPER METHODS ---------------------- //

// Extract command from POST data:
function getCommand() {
  global $method;
  if(!isset($method['action'])) return NULL;

  return strtolower(
    filter_var(
     $method['action'],
      FILTER_SANITIZE_SPECIAL_CHARS
    )
  );
}

// Extract a param from POST data by name:
function getParam($name, $filter) {
  global $method;
  $v = isset($method[$name]) ? $method[$name] : NULL;
  return validate($name, $filter ? filter_var($v, $filter) : $v);
}

// Extract vars from POST data:
function getParams($varnames) {
  global $method;

  $p = array();
  foreach($varnames as $name => $filter) {
    $p[$name] = getParam($name, $filter);
  }

  // Exit here if param errors found:
  if(hasErrors()) {
    debug('Params',$p);
    writeResponse(false);
  } else {
    return $p;
  }
}

?>