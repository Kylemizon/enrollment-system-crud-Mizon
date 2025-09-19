<?php

require_once "../../connection/dbcon.php";

$subQuery = 
"SELECT subject_id, subject_name, semester_tbl.sem_name
FROM subject_tbl
JOIN semester_tbl ON subject_tbl.sem_id = semester_tbl.sem_id
";
$sbmt = $connection->prepare($subQuery);
$sbmt->execute();
$subject = $sbmt->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($subject);

?>