<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $yearID = $_POST['year_id'] ?? '';
    $yearFrom = $_POST['year_from'] ?? '';
    $yearTo = $_POST['year_to'] ?? '';
    if(!$yearID){ echo json_encode(['status'=>'error','message'=>'Year ID missing']); exit; }

    $stmt = $connection->prepare("UPDATE year_tbl SET year_from=?,year_to=? WHERE year_id=?");
    $stmt->execute([$yearFrom,$yearTo,$yearID]);

    echo json_encode(['status'=>'success','message'=>'Year updated successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>