<?php

require_once "../../connection/dbcon.php";

$yrQuery = "SELECT * FROM year_tbl";
$yrmt = $connection->prepare($yrQuery);
$yrmt->execute();
$year = $yrmt->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($year);
?>