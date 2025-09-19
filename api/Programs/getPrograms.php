<?php

require_once "../../connection/dbcon.php";

$progQuery = 
"SELECT program_id, program_name,institute_tbl.ins_name
FROM program_tbl
JOIN institute_tbl ON program_tbl.ins_id = institute_tbl.ins_id
";
$prmt = $connection->prepare($progQuery);
$prmt->execute();
$program = $prmt->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($program);
?>