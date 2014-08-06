<?
require "extract.php";

$d = (new DateTime())->format('dmY-His');
$filename = "comp-extract-$d.csv";

// Cache file:
$file = fopen(realpath('./cache')."/$filename", 'w');
fwrite($file, writeData(getExtract()));
fclose($file);
?>