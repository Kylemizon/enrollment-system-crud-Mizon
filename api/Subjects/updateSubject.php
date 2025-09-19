<?php
header('Content-Type: application/json');
$response = ['success'=>false,'message'=>''];

$subID = $_POST['subject_id'] ?? '';
$subName = $_POST['subject_name'] ?? '';
$semID = $_POST['sem_id'] ?? '';

if(!empty($subID)){
    require_once "../../connection/dbcon.php";
    try{
        $stmt = $connection->prepare("UPDATE subject_tbl SET subject_name=?, sem_id=? WHERE subject_id=?");
        $stmt->execute([$subName, $semID, $subID]);
        $response['success'] = true;
        $response['message'] = "Subject updated successfully!";
    }catch(PDOException $e){
        $response['message'] = "Database Error: ".$e->getMessage();
    }
}else{
    $response['message'] = "Subject ID is required!";
}

echo json_encode($response);
exit;
