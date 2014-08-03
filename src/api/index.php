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
$debug = preg_match('/test/i',$_SERVER['HTTP_HOST']) === 1;

// check competition is still running:
if(competitionIsClosed()) {
  error(1, 'competition is now closed', true);
}

// check for valid JSON post data:
checkPostData();

// Grab current user's FacebookID from session:
$fb_id = getFBUserId();

// check facebook session is valid:
if(is_null($fb_id)) {
  error(1, 'failed to authorise', true);
}

// Grab Command from request and execute:
$cmd = getCommand();
addToOutput('action', $cmd);

switch($cmd) {

  case 'verify':
    $success = true;
    break;

  case 'validate-image':
    $success = examineEntry();;
    break;

  case 'retrieve':
    $result = retrieveEntry($fb_id);
    addToOutput('data', $result);
    $success = true;
    break;

  case 'insert':
    $vars = array(
      "first_name" => FILTER_SANITIZE_SPECIAL_CHARS,
      "last_name" =>  FILTER_SANITIZE_SPECIAL_CHARS,
      "phone" => FILTER_SANITIZE_SPECIAL_CHARS,
      "state" => FILTER_SANITIZE_SPECIAL_CHARS,
      "email" => FILTER_SANITIZE_EMAIL,
      "selections" => FILTER_SANITIZE_SPECIAL_CHARS,
      "avatars" => FILTER_UNSAFE_RAW
    );
    $params = getParams($vars);

    // Add to DB:
    $success = insertEntry($fb_id, $params);

    // if errors generated from insert/update, quit here:
    if(hasErrors()) writeResponse($success);

    // Generate image:
    $db_id = getEntryId();
    debug('entryId',$db_id);
    $result = generateEntryImage($fb_id, $db_id, $params);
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