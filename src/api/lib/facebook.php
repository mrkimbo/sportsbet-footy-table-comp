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
use Facebook\Entities\SignedRequest;

$_SESSION_ID = 'fb-session';

/**
 * retrieve App info
 */
function getAppInfo() {
  global $debug;

  if($debug) {
    return array(
      'app_id' => '616021898517380',
      'secret' => 'ca37b14b8c502eb6882ede18df46d3da'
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
function getFBSession($token, $signedRequest) {
  global $_SESSION_ID;

  $info = getAppInfo();
  FacebookSession::setDefaultApplication(
    $info['app_id'],
    $info['secret']
  );

  try {
    return new FacebookSession(
      $token,
      new SignedRequest($signedRequest)
    );
  } catch(FacebookRequestException $ex) {
    error(1, $ex->getMessage(), true);
  }
}

/**
 * Extract FacebookID from current session:
 */
function getFBUserId() {
  global $post_data;

  // use fb-auth-token from post request:
  $token = $post_data['accessToken'];
  $sr = $post_data['signedRequest'];

  //debug('token', $sr);
  //debug('cookie', $_COOKIE['fbsr_604792542973649']);

  // get session and check user:
  $session = getFBSession($token, $sr);

  try {
    if(!$session) throw new Exception();
    $session->validate();
  } catch (Exception $ex) {

    error(0, $ex->getMessage());
    return NULL;
  }

  // valid session - return user id:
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