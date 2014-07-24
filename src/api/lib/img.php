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
$positions = array(
  array(93,104),
  array(169,104),
  array(246,104),
  array(321,104),
  array(30,171),
  array(387,171),
  array(93,234),
  array(169,234),
  array(246,234),
  array(321,234)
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
  //debug('addAvatar', filter_var($url, FILTER_SANITIZE_URL));
  try {
    //$img->readImage(filter_var($url, FILTER_SANITIZE_URL));
    $img->readImage(rawurldecode($url));
    $template->compositeImage($img, Imagick::COMPOSITE_DEFAULT, $x, $y);
  } catch(Exception $err) {
    error(5, $err->getMessage());
  }
}

?>
