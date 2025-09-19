<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $semID = $_POST['sem_id'] ?? '';
    if(!$semID){ echo json_encode(['status'=>'error','message'=>'Semester ID missing']); exit; }

    $stmt = $connection->prepare("DELETE FROM semester_tbl WHERE sem_id=?");
    $stmt->execute([$semID]);

    echo json_encode(['status'=>'success','message'=>'Semester deleted successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
