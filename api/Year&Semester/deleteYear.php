<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $yearID = $_POST['year_id'] ?? '';
    if(!$yearID){ echo json_encode(['status'=>'error','message'=>'Year ID missing']); exit; }

    $stmt = $connection->prepare("DELETE FROM year_tbl WHERE year_id=?");
    $stmt->execute([$yearID]);

    echo json_encode(['status'=>'success','message'=>'Year deleted successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
