<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $studID = $_POST['stud_id'] ?? '';
    if (!$studID) { echo json_encode(['status'=>'error','message'=>'Student ID missing.']); exit; }

    $stmt = $connection->prepare("DELETE FROM student_tbl WHERE stud_id=?");
    $stmt->execute([$studID]);

    echo json_encode(['status'=>'success','message'=>'Student deleted successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
