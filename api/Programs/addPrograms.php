<?php
require_once "../../connection/dbcon.php";

$progID = $_POST['program_id'];
$programName = $_POST['program_name'];
$insID = $_POST['ins_id'];

if (!empty($programName) && !empty($insID)) {
    try {
        $checkQuery = "SELECT program_id FROM program_tbl WHERE program_name = ?";
        $stmt = $connection->prepare($checkQuery);
        $stmt->execute([$programName]);

        if ($stmt->rowCount() == 0) {
            $insertQuery = "INSERT INTO program_tbl (program_id,program_name, ins_id) VALUES (?,?,?)";
            $stmt = $connection->prepare($insertQuery);
            $stmt->execute([$progID,$programName, $insID]);
            echo "Program added successfully!";
        } else {
            echo "Program already exists!";
        }
    } catch (PDOException $e) {
        echo "Database Error: " . $e->getMessage();
    }
} else {
    echo "Please fill all fields!";
}
?>
