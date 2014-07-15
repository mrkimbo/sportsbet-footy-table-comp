<?
//require "lib/facebook.php";
require "lib/params.php";
require "lib/validation.php";
require "lib/db.php";
require "lib/json.php";


// -- MAIN --
$success = false;
$method = $_GET;
$vars = array();
$debug = false;

switch(getCommand()) {
  case 'insert':
    $vars = array(
      "fb_id" => FILTER_SANITIZE_NUMBER_INT,
      "first_name" => FILTER_SANITIZE_SPECIAL_CHARS,
      "last_name" =>  FILTER_SANITIZE_SPECIAL_CHARS,
      "phone" => FILTER_SANITIZE_SPECIAL_CHARS,
      "state" => FILTER_SANITIZE_SPECIAL_CHARS,
      "email" => FILTER_SANITIZE_EMAIL,
      "entry" => FILTER_SANITIZE_SPECIAL_CHARS
    );
    $params = getParams($vars);
    $success = insertEntry($params);
    break;

  case 'update':
    $vars = array(
      "first_name" => FILTER_SANITIZE_SPECIAL_CHARS,
      "last_name" =>  FILTER_SANITIZE_SPECIAL_CHARS,
      "phone" => FILTER_SANITIZE_SPECIAL_CHARS,
      "state" => FILTER_SANITIZE_SPECIAL_CHARS,
      "email" => FILTER_SANITIZE_EMAIL,
      "entry" => FILTER_SANITIZE_SPECIAL_CHARS
    );
    $id = getParam('fb_id', FILTER_SANITIZE_NUMBER_INT);
    $params = getParams($vars);
    $success = updateEntry($id, $params);
    break;

  case 'retrieve':
    $id = getParam('fb_id', FILTER_SANITIZE_NUMBER_INT);
    $result = retrieveEntry($id);
    addToOutput('data', $result);
    $success = !is_null($result);
    break;

  default:
    error(4, 'Unrecognised command');
    $success = false;
    break;
}

// inject entry state into response and write to output:
writeResponse($success);

?>