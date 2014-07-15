<?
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
function getParam($name) {
  global $method;
  return isset($method[$name]) ? $method[$name] : NULL;
}

// Extract vars from POST data:
function getParams($varnames) {
  global $method;

  $p = array();
  $v = NULL;
  foreach($varnames as $name => $filter) {
    $v = getParam($name);
    //debug('getParams', "$name:$filter = $v");
    if($v) {
      $p[$name] = $filter ? filter_var($v, $filter) : $v;
    } else {
      error(4, 'Missing parameter {'.$name.'}', true);
    }
  }

  debug('Params',$p);
  validateParams($p);

  // Exit here if param errors found:
  if(hasErrors()) {
    writeResponse(false);
  } else {
    return $p;
  }
}

?>