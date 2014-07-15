<?
require "params.php";
require "db.php";

header("Content-Type: image/png");

$image;
$vars = array(
  "id" => FILTER_SANITIZE_NUMBER_INT
);
$params = getParams($vars);

// Check for cached image:
if(


// Create image:


/*$overlay = imagecreatefrompng("overlay.png");
$overlay_width = imagesx($overlay);
$overlay_height = imagesy($overlay);
$im = imagecreatefrompng("firstimage.png");
$width = imagesx($im);
$height = imagesy($im);
$dest_x = 0;
$dest_y = 0;
imagecopymerge($im, $overlay, $dest_x, $dest_y, 0, 0, $overlay_width, $overlay_height, 100);

imagepng($im);*/







?>