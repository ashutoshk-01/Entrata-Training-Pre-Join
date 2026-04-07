<?php

//Sample data
$students = [
    ["id" => 1, "name" => "Ashutosh"],
    ["id" =>2, "name" => "Rahul"]
];

// GET request
if($_SERVER['REQUEST_METHOD'] == 'GET'){
    echo json_encode($students);
}

//POST request
if($_SERVER['REQUEST_METHOD'] == 'POST'){
    $data = json_decode(file_get_content("php://input"), true);
    $students[] = $data;
    echo json_encode(["message" => "Student added", "data" => $students]);
}
?>