<?php

$cars = array("Volvo", "BMW", "Toyota");
sort($cars);
print_r($cars);

$numbers = array(4, 6, 2, 22, 11);
sort($numbers);
print_r($numbers);

//descending sort - rsort()
$cars = array("Volvo", "BMW", "Toyota");
rsort($cars);
print_r($cars);

$numbers = array(4, 6, 2, 22, 11);
rsort($numbers);
print_r($numbers);


//Associative array sort
$age = array("Peter"=>"35", "Ben"=>"37", "Joe"=>"43");
asort($age);
print_r($age);

$age = array("Peter"=>"35", "Ben"=>"37", "Joe"=>"43");
arsort($age);
print_r($age);


// Sort an associative array in ascending order, according to the key:
$age = array("Peter"=>"35", "Ben"=>"37", "Joe"=>"43");
ksort($age);
print_r($age);

// Sort an associative array in descending order, according to the key:
$age = array("Peter"=>"35", "Ben"=>"37", "Joe"=>"43");
krsort($age);
print_r($age);


?>

