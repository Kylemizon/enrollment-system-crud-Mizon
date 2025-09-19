
<?php

include "../../connection/dbcon.php";
header("Content-Type: application/json");
$studQuery = 
"SELECT stud_id, last_name,first_name,middle_name, allowance, program_tbl.program_name
FROM student_tbl
JOIN program_tbl ON student_tbl.program_id = program_tbl.program_id
GROUP BY stud_id
";
$stmt = $connection->prepare($studQuery);
$stmt->execute();
$students = $stmt->fetchAll(PDO::FETCH_ASSOC);
echo json_encode($students);
?>
