<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $subID = $_POST['sub_id'] ?? '';
    if(!$subID){ echo json_encode(['status'=>'error','message'=>'Subject ID missing']); exit; }

    $stmt = $connection->prepare("DELETE FROM subject_tbl WHERE sub_id=?");
    $stmt->execute([$subID]);

    echo json_encode(['status'=>'success','message'=>'Subject deleted successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
