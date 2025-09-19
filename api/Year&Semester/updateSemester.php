<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $semID = $_POST['sem_id'] ?? '';
    $semName = $_POST['sem_name'] ?? '';
    if(!$semID){ echo json_encode(['status'=>'error','message'=>'Semester ID missing']); exit; }

    $stmt = $connection->prepare("UPDATE semester_tbl SET sem_name=? WHERE sem_id=?");
    $stmt->execute([$semName,$semID]);

    echo json_encode(['status'=>'success','message'=>'Semester updated successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
