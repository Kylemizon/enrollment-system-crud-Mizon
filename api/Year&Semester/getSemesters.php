<?php

require_once "../../connection/dbcon.php";

$semQuery = "SELECT * FROM semester_tbl";
$semt = $connection->prepare($semQuery);
$semt->execute();
$semester = $semt->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($semester);
?>