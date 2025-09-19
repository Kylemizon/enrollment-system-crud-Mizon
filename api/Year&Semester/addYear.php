<?php

header('Content-Type: application/json');
$response = ['success'=>false,'message'=>''];

    $yearID = $_POST['year_id'] ?? '';
    $yearFrom = $_POST['year_from'] ?? '';
    $yearTo = $_POST['year_to'] ?? '';


if(!empty($yearName)){
    require_once "../../connection/dbcon.php";
    try{
        $stmt = $connection->prepare("INSERT INTO year_tbl(year_id,year_from,year_to) VALUES (?,?,?)");
        $stmt->execute([$yearID,$yearFrom,$yearTo]);
        $response['success'] = true;
        $response['message'] = "Year added successfully!";
    }catch(PDOException $e){
        $response['message'] = "Database Error: ".$e->getMessage();
    }
}else{
    $response['message'] = "Please fill in year name!";
}

echo json_encode($response);
exit;

?>


