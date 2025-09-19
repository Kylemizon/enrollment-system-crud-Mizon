<?php
header('Content-Type: application/json');
require_once "../../connection/dbcon.php";

try {
    $studID = $_POST['stud_id'] ?? '';
    $lastName = $_POST['last_name'] ?? '';
    $firstName = $_POST['first_name'] ?? '';
    $midName = $_POST['middle_name'] ?? '';
    $allowance = $_POST['allowance'] ?? '';
    $progID = $_POST['program_id'] ?? '';

    if (!$studID || !$lastName || !$firstName || !$midName || !$allowance || !$progID) {
        echo json_encode(['status'=>'error','message'=>'Please fill all fields.']);
        exit;
    }

    $check = $connection->prepare("SELECT stud_id FROM student_tbl WHERE stud_id=?");
    $check->execute([$studID]);
    if($check->rowCount()>0){
        echo json_encode(['status'=>'error','message'=>'Student ID already exists.']);
        exit;
    }

    $stmt = $connection->prepare("INSERT INTO student_tbl (stud_id,last_name,first_name,middle_name,program_id,allowance) VALUES (?,?,?,?,?,?)");
    $stmt->execute([$studID,$lastName,$firstName,$midName,$progID,$allowance]);

    echo json_encode(['status'=>'success','message'=>'Student added successfully.']);
} catch(PDOException $e){
    echo json_encode(['status'=>'error','message'=>$e->getMessage()]);
}
?>
