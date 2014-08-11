<?
include "./lib/img.php";

$avatar = 'http://localhost/Stash/FootyTableMicrosite/src/api/img/dummy_avatar.jpg';

$filename = generateEntryImage('test', '000',
  array(
    'avatars' => "$avatar,$avatar,$avatar,$avatar,$avatar,".
      "$avatar,$avatar,$avatar,$avatar,$avatar"
  )
);

$img = './img/'.pathinfo($filename)['filename'];
?>
<img src='<?=$img?>.jpg' />