<?php

$host='localhost';
$dbname='enrollment_mizon_db';
$username='root';
$password='';
$charset='utf8mb4';

$dsn="mysql:host=$host;dbname=$dbname;charset=$charset";

try{
    $connection = new PDO($dsn,$username,$password);        

}catch (PDOException $e){
     echo 'connection failed';
}   
?>