<?php
header('Content-Type: application/json');
$response = ['success'=>false,'message'=>''];

$progID = $_POST['program_id'] ?? '';

if(!empty($progID)){
    require_once "../../connection/dbcon.php";
    try{
        $stmt = $connection->prepare("DELETE FROM program_tbl WHERE program_id=?");
        $stmt->execute([$progID]);
        $response['success'] = true;
        $response['message'] = "Program deleted successfully!";
    }catch(PDOException $e){
        $response['message'] = "Database Error: ".$e->getMessage();
    }
}else{
    $response['message'] = "Program ID is required!";
}

echo json_encode($response);
exit;
