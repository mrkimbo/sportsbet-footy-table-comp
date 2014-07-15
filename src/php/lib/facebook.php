<?
//session_start();

//require "../fb-sdk/autoload.php";

/*
use Facebook\FacebookJavascriptLoginHelper;
use Facebook\FacebookSession;
*/

/*function getFBSession() {
  $helper = new FacebookJavascriptLoginHelper();
  $session = NULL;

  try {
    $session = $helper->getSession();
  } catch(FacebookRequestException $ex) {
      // When Facebook returns an error
      error('getFBSession::FB-Exception',$ex);
      print_r('FB Exception\n'.$ex);

  } catch(\Exception $ex) {
      // When validation fails or other local issues
      error('getFBSession::Other-Exception', $ex);
      print_r('Other Exception\n'.$ex);
  }
  if ($session) {
    // Logged in.
    debug('getFBSession','got FB session');
  }

  return $session;
}*/


/*FacebookSession::setDefaultApplication(
  '604792542973649',
  'cd4b06b89ce14f5f97898e127a2f8459'
);*/

//$fbSession = getFBSession();

/*$token = $_GET['auth'];
$auth = file_get_contents(
  'https://graph.facebook.com/debug_token?input_token='.$token.
  '&access_token=a04383928053f9c6a0b82e86d67eb505'
);
debug('auth',$auth);*/

?>