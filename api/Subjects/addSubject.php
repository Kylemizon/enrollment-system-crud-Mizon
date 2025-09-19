<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $subName = $_POST['sub_name'] ?? '';
    $semID = $_POST['sem_id'] ?? '';
    if(!$subName || !$semID){ echo json_encode(['status'=>'error','message'=>'Fill all fields']); exit; }

    $stmt = $connection->prepare("INSERT INTO subject_tbl (sub_name, sem_id) VALUES (?,?)");
    $stmt->execute([$subName,$semID]);

    echo json_encode(['status'=>'success','message'=>'Subject added successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
