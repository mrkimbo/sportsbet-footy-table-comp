<?
require "extract.php";

$d = (new DateTime())->format('dmY-His');
$filename = "comp-extract-$d.csv";

// Extract and download:
writeHeaders($filename);
echo writeData(getExtract());
?>