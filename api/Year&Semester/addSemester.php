<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $semName = $_POST['sem_name'] ?? '';
    if(!$semName){ echo json_encode(['status'=>'error','message'=>'Semester missing']); exit; }

    $stmt = $connection->prepare("INSERT INTO semester_tbl (sem_name) VALUES (?)");
    $stmt->execute([$semName]);

    echo json_encode(['status'=>'success','message'=>'Semester added successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
