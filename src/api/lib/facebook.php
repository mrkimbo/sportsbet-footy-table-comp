<?
/**
 Error Codes:
  0 - OK
  1 - Auth Error
  2 - SQL Error
  3 - Security Error
  4 - Missing Info
*/

require "fb-sdk/autoload.php";

use Facebook\FacebookJavascriptLoginHelper;
use Facebook\FacebookRequestException;
use Facebook\FacebookRequest;
use Facebook\FacebookSession;
use Facebook\GraphUser;

$_SESSION_ID = 'fb-session';

/**
 * retrieve App info
 */
function getAppInfo() {
  global $debug;

  if($debug) {
    return array(
      'app_id' => '604792542973649',
      'secret' => 'cd4b06b89ce14f5f97898e127a2f8459'
    );
  } else {
    return array (
      'app_id' => '604289759690594',
      'secret' => '1bb74a9bda9f4e738f3d67a75db7c38f'
    );
  }
}

/**
 * Save FBSession in PHP session var:
 */
function saveSession($session) {
  global $_SESSION_ID;
  $_SESSION[$_SESSION_ID] = $session;
}

/**
 * Wipe session info:
 */
function killSession() {
  global $_SESSION_ID;
  $_SESSION[$_SESSION_ID] = NULL;
}

/**
 * Pickup session cookie from JS login and store in session:
 */
function getFBSession() {
  global $_SESSION_ID;

  $info = getAppInfo();
  FacebookSession::setDefaultApplication(
    $info['app_id'],
    $info['secret']
  );

  // first check for PHP session variable:
  if(isset($_SESSION[$_SESSION_ID])) {
    return $_SESSION[$_SESSION_ID];
  }

  // if no session available, pickup session from JS:
  $helper = new FacebookJavascriptLoginHelper();

  try {
    return $helper->getSession();

  } catch(FacebookRequestException $ex) {
    // When Facebook returns an error
    error(1, $ex->getResponse());

  } catch(Exception $ex) {
    // When validation fails or other local issues
    error(1, $ex->getMessage());
  }

  return NULL;
}

/**
 * Extract FacebookID from current session:
 */
function getFBUserId() {

  // get session and check user:
  $session = getFBSession();
  try {
    if(!$session) throw new Exception();
    $session->validate();
  } catch (Exception $ex) {

    debug('session', $_SESSION['fb-session']);
    debug('cookie', $_COOKIE['fbsr_604792542973649']);

    // invalid or no session - clear any stored values and exit:
    killSession();
    return NULL;
  }

  // valid session - save and return user id:
  saveSession($session);
  return $session->getUserId();
}








// ---- DEV ----
/**
 * Request FB profile for current user and return id:
 */
/*function getFBProfileId() {
  global $session;

  try {
    $request = new FacebookRequest($session, 'GET', '/me');
    $response = $request->execute();

  } catch(Exception $ex) {
    // api call failed - return NULL;
    return NULL;
  }

  // extract and return id from returned profile:
  $profile = $response->getGraphObject('Facebook\GraphUser');
  return $profile ? $profile->getId() : NULL;
}*/


?>