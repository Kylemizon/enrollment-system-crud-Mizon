<?php
header('Content-Type: application/json');
$response = ['success'=>false,'message'=>''];

$studID = $_POST['stud_id'] ?? '';
$lastName = $_POST['last_name'] ?? '';
$firstName = $_POST['first_name'] ?? '';
$midName = $_POST['middle_name'] ?? '';
$allowance = $_POST['allowance'] ?? '';
$progID = $_POST['program_id'] ?? '';

if(!empty($studID)){
    require_once "../../connection/dbcon.php";
    try{
        $stmt = $connection->prepare("UPDATE student_tbl SET last_name=?, first_name=?, middle_name=?, program_id=?, allowance=? WHERE stud_id=?");
        $stmt->execute([$lastName, $firstName, $midName, $progID, $allowance, $studID]);
        $response['success'] = true;
        $response['message'] = "Student updated successfully!";
    }catch(PDOException $e){
        $response['message'] = "Database Error: ".$e->getMessage();
    }
}else{
    $response['message'] = "Student ID is required!";
}

echo json_encode($response);
exit;
