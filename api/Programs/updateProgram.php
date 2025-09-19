<?php
header('Content-Type: application/json');
$response = ['success'=>false,'message'=>''];

$progID = $_POST['program_id'] ?? '';
$progName = $_POST['program_name'] ?? '';
$insID = $_POST['ins_id'] ?? '';

if(!empty($progID)){
    require_once "../../connection/dbcon.php";
    try{
        $stmt = $connection->prepare("UPDATE program_tbl SET program_name=?, ins_id=? WHERE program_id=?");
        $stmt->execute([$progName, $insID, $progID]);
        $response['success'] = true;
        $response['message'] = "Program updated successfully!";
    }catch(PDOException $e){
        $response['message'] = "Database Error: ".$e->getMessage();
    }
}else{
    $response['message'] = "Program ID is required!";
}

echo json_encode($response);
exit;
