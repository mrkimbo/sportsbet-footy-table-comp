<?

/**
 Error Codes:
  0 - OK
  1 - Auth Error
  2 - SQL Error
  3 - Security Error
  4 - Missing Info
  5 - Environment/Script Error
*/
// ---------------------------- IMAGE GENERATION ---------------------------- //

$rootFolder = realpath('./img');
$cols = array(30,94,169,246,322,386);
$rows = array(141,220,296);
$positions = array(
  array($cols[1],$rows[0]),
  array($cols[2],$rows[0]),
  array($cols[3],$rows[0]),
  array($cols[4],$rows[0]),
  array($cols[0],$rows[1]),
  array($cols[5],$rows[1]),
  array($cols[1],$rows[2]),
  array($cols[2],$rows[2]),
  array($cols[3],$rows[2]),
  array($cols[4],$rows[2])
);

function generateEntryImage($fb_id, $params) {
  global $rootFolder, $positions;

  if (extension_loaded('imagick') !== TRUE) {
    error(5, 'Imagick extension is not loaded.', true);
    return;
  }

  $filename = $rootFolder.'/'.$fb_id.'.jpg';

  // load template:
  $template = new Imagick();
  $template->readImage($rootFolder.'/template.jpg');

  $friends = explode(',',$params['avatars']);
  if(count($friends) < 10) {
    //error(4, "Param {avatars} contains less than 10 items", true);
  }

  $pos = NULL;
  foreach($friends as $idx => $friend) {
    $pos = $positions[$idx];
    addAvatar($template, $friend, $pos[0], $pos[1]);
  }

  // Save final image and return path:
  $template->writeImage($filename);
  return $filename;
}

function addAvatar($template, $url, $x, $y) {
  //debug('avatar', $url);
  $img = new Imagick();
  try {
    $img->readImage(rawurldecode($url));
    $template->compositeImage($img, Imagick::COMPOSITE_DEFAULT, $x, $y);
  } catch(Exception $err) {
    error(5, $err->getMessage());
  }
}

?>
