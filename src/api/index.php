<?
require "lib/params.php";
require "lib/validation.php";
require "lib/db.php";
require "lib/json.php";
require "lib/facebook.php";
require "lib/img.php";

session_start();

// -- MAIN --
$success = false;
$vars = array();
$debug = TRUE;


// check competition is still running:
if(competitionIsClosed()) {
  error(1, 'competition is now closed', true);
}

// check for valid JSON post data:
checkPostData();

// Grab current user's FacebookID from session:
$fb_id = getFBUserId();

if(is_null($fb_id)) {
  error(1, 'failed to authorise', true);
}

// Grab Command from request and execute:
switch(getCommand()) {
  case 'insert':
    $vars = array(
      "first_name" => FILTER_SANITIZE_SPECIAL_CHARS,
      "last_name" =>  FILTER_SANITIZE_SPECIAL_CHARS,
      "phone" => FILTER_SANITIZE_SPECIAL_CHARS,
      "state" => FILTER_SANITIZE_SPECIAL_CHARS,
      "email" => FILTER_SANITIZE_EMAIL,
      "selections" => FILTER_SANITIZE_SPECIAL_CHARS
    );
    $params = getParams($vars);

    // if entry already exists, just update:
    // protection against resending insert request twice
    if(retrieveEntry($fb_id)){
      $success = updateEntry($fb_id, $params);
    } else {
      $success = insertEntry($fb_id, $params);
    }
    break;

  case 'update':
    $vars = array(
      "first_name" => FILTER_SANITIZE_SPECIAL_CHARS,
      "last_name" =>  FILTER_SANITIZE_SPECIAL_CHARS,
      "phone" => FILTER_SANITIZE_SPECIAL_CHARS,
      "state" => FILTER_SANITIZE_SPECIAL_CHARS,
      "email" => FILTER_SANITIZE_EMAIL,
      "selections" => FILTER_SANITIZE_SPECIAL_CHARS
    );
    $params = getParams($vars);
    $success = updateEntry($fb_id, $params);
    break;

  case 'retrieve':
    $result = retrieveEntry($fb_id);
    addToOutput('data', $result);
    $success = true;
    break;

  case 'image':
    $vars = array(
      "avatars" => FILTER_UNSAFE_RAW
    );
    $params = getParams($vars);
    $result = generateEntryImage($fb_id, $params);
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