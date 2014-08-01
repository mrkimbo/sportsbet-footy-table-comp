<?
require "../lib/json.php";
require "../lib/db.php";


$mysqli = new mysqli("localhost", "root", "root", "sb-footytable-comp");
if ($mysqli->connect_errno) {
  error(2, "Failed to connect to MySQL {" . $mysqli->connect_errno . "} " . $mysqli->connect_error);
}

/**
 * Extract rows from Database
 */
function getExtract() {
  global $mysqli;

  $sql = "SELECT entries.id, entries.fb_id, entries.created, first_name, ".
    "last_name, phone, state, email, over_18, selections FROM entries ".
    "INNER JOIN ( SELECT fb_id, MAX(created) as created FROM entries ".
      "GROUP BY fb_id ) max_date ".
      "ON entries.fb_id = max_date.fb_id ".
      "AND entries.created = max_date.created";

  $result = $mysqli->query($sql);

  if($mysqli->errno){
    exit('DB Error');
  }

  return $result;
}

/**
 * Format as CSV and write to output buffer
 */
function writeData($result) {

  if(!isset($result) || $result->num_rows === 0) exit('no results');

  ob_start();
  $df = fopen("php://output", 'w');

  // write row data:
  $first = true;
  while($row = $result->fetch_assoc()) {
    if($first) {
      // write column names:
      $first = false;
      fputcsv($df, array_keys($row));
    }
    // write values:
    fputcsv($df, $row);
  }

  fclose($df);
  return ob_get_clean();
}

/**
 * Write out headers for CSV and file download
 */
function writeHeaders($filename) {
  // disable caching
  $now = gmdate("D, d M Y H:i:s");
  header("Expires: Tue, 03 Jul 2001 06:00:00 GMT");
  header("Cache-Control: max-age=0, no-cache, must-revalidate, proxy-revalidate");
  header("Last-Modified: {$now} GMT");

  // force download
  header("Content-Type: application/force-download");
  header("Content-Type: application/octet-stream");
  header("Content-Type: application/download");

  // disposition / encoding on response body
  header("Content-Disposition: attachment;filename={$filename}");
  header("Content-Transfer-Encoding: binary");
}

$d = (new DateTime())->format('dmY:His');

writeHeaders("comp-extract-$d.csv");
echo writeData(getExtract());
?>