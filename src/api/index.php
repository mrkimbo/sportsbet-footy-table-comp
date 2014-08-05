<?
require "lib/config.php";
require "lib/params.php";
require "lib/validation.php";
require "lib/db.php";
require "lib/json.php";
require "lib/facebook.php";
require "lib/img.php";


// -- MAIN --
$success = false;
$vars = array();
$debug = true;

// check competition is still running:
if(competitionIsClosed()) {
  error(1, 'competition is now closed', true);
}

// check for valid JSON post data:
checkPostData();

// Grab current user's FacebookID from fb-session:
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
    // nothing to do here - just making sure our fbSession is valid
    $success = true;
    break;

  case 'save':
    $vars = array(
      "first_name" => FILTER_SANITIZE_SPECIAL_CHARS,
      "last_name" =>  FILTER_SANITIZE_SPECIAL_CHARS,
      "phone" => FILTER_SANITIZE_SPECIAL_CHARS,
      "state" => FILTER_SANITIZE_SPECIAL_CHARS,
      "email" => FILTER_SANITIZE_EMAIL,
      "selections" => FILTER_SANITIZE_SPECIAL_CHARS,
      "avatars" => FILTER_UNSAFE_RAW,
      "canPost" => FILTER_SANITIZE_STRING,
      "tags" => FILTER_UNSAFE_RAW
    );
    $params = getParams($vars);

    // Add to DB:
    $success = insertEntry($fb_id, $params);

    // if errors generated from insert/update or no post perms, quit here:
    if(hasErrors() || !$params['canPost'] == '1') {
      writeResponse($success);
    }

    // --------- ONLY EXECUTES IF USER HAS POST PERMS --------- //

    // Generate image:
    $db_id = getEntryId();
    debug('entryId',$db_id);
    $filename = generateEntryImage($fb_id, $db_id, $params);
    $success = !is_null($filename);

    // if errors generated from image generation quit here:
    if(hasErrors()) {
      writeResponse($success);
    }

    $result = postToWall($filename,$params['tags']);
    if($result) {
      addToOutput('data', $result->asArray());
      $success = true;
    } else {
      $success = false;
    }
    break;

  default:
    error(4, 'Unrecognised command');
    $success = false;
    break;
}

// inject entry state into response and write to output:
writeResponse($success);

?>