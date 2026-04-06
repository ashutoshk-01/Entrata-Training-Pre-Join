<?php
$myArr = array("Volvo", 15, ["apples", "bananas"]);


$cars = array("Volvo", "BMW", "Toyota");
echo count($cars);

echo $cars[0]; //acessing by index

$cars[1] = "Ford"; //change the value of array item
var_dump($cars);

$cars = array("Volvo", "BMW", "Toyota"); //loop through the array items
foreach ($cars as $x) {
  echo "$x <br>";
}

//Associative arrays - used name -keys
$car = array("brand"=>"Ford", "model"=>"Mustang", "year"=>1964);
var_dump($car);

echo $car["model"];

$car["year"] = 2024;
var_dump($car);

foreach ($car as $x => $y) {
  echo "$x: $y <br>";
}



//creating arrays:


$cars = array("Volvo", "BMW", "Toyota");

$cars = ["Volvo", "BMW", "Toyota"];

$cars = [
  "Volvo",
  "BMW",
  "Toyota"
];

$cars = [
  "Volvo",
  "BMW",
  "Toyota",
];

$cars = [
  0 => "Volvo",
  1 => "BMW",
  2 =>"Toyota"
];

$myCar = [
  "brand" => "Ford",
  "model" => "Mustang",
  "year" => 1964
];


$cars = [];
$cars[0] = "Volvo";
$cars[1] = "BMW";
$cars[2] = "Toyota";


$myCar = [];
$myCar["brand"] = "Ford";
$myCar["model"] = "Mustang";
$myCar["year"] = 1964;

$myArr = [];
$myArr[0] = "apples";
$myArr[1] = "bananas";
$myArr["fruit"] = "cherries";


//Accessing array elements
$cars = array("Volvo", "BMW", "Toyota");
echo $cars[2];

$cars = array("brand" => "Ford", "model" => "Mustang", "year" => 1964);
echo $cars["year"];


echo $cars["model"];
echo $cars['model'];

//function as a array element
function myFunction1() {
  echo "I come from a function!";
}

$myArr = array("Volvo", 15, "myFunction1");

$myArr[2](); //caling function by accessing array element


//Associative array 
function myFunction() {
  echo "I come from a function!";
}

$myArr = array("car" => "Volvo", "age" => 15, "message" => "myFunction");

$myArr["message"]();


//loop through associative array
$car = array("brand"=>"Ford", "model"=>"Mustang", "year"=>1964);

foreach ($car as $x => $y) {
  echo "$x: $y <br>";
}


$cars = array("Volvo", "BMW", "Toyota");
foreach ($cars as $x) {
  echo "$x <br>";
}


//Update arrays
$cars = array("Volvo", "BMW", "Toyota");
$cars[1] = "Ford";



$cars = array("brand" => "Ford", "model" => "Mustang", "year" => 1964);
$cars["year"] = 2024;


$cars = array("Volvo", "BMW", "Toyota");
foreach ($cars as &$x) {
  $x = "Ford";
}
unset($x);
var_dump($cars);


//Add items to the array
// [] - adds a single item to the end of an array
// array_push() - adds one or more items to the end of an array
// array_unshift() - adds one or more items to the beginning of an array
// array_splice() - removes a portion of an array and replaces it with new elements
// array_merge() - merges two or more arrays


$fruits = array("Apple", "Banana", "Cherry");
$fruits[] = "Orange";
var_dump($fruits);

$cars = array("brand" => "Ford", "model" => "Mustang");
$cars["color"] = "Red";
var_dump($cars);


//Add multiple items to the end
$fruits = array("Apple", "Banana", "Cherry");
array_push($fruits, "Orange", "Kiwi", "Lemon");
var_dump($fruits);

//Add multiple items to the associative arrays
$cars = array("brand" => "Ford", "model" => "Mustang");
$cars += ["color" => "red", "year" => 1964];
var_dump($cars);

//Add to the begining of the array
$fruits = array("Apple", "Banana", "Cherry");
array_unshift($fruits, "Orange", "Kiwi", "Lemon");
var_dump($fruits);

// Insert a new array item at index 1 of the $fruits array:
$fruits = array("Apple", "Banana", "Cherry");
$new_fruit = "Orange";
array_splice($fruits, 1, 0, $new_fruit); // insert "Orange" at index 1
var_dump($fruits);



$fruits1 = array("Apple", "Banana");
$fruits2 = array("Cherry", "Orange");
$result = array_merge($fruits1, $fruits2);
var_dump($result);

//Delete array elements

//delete starting from first element till
$cars = array("Volvo", "BMW", "Toyota");
array_splice($cars, 1, 1);
var_dump($cars);

$cars = array("Volvo", "BMW", "Toyota");
unset($cars[1]);  //remove the second item
var_dump($cars);
//delete multiple elements

$cars = array("Volvo", "BMW", "Toyota");
array_splice($cars, 1, 2);
var_dump($cars);


$cars = array("Volvo", "BMW", "Toyota");
unset($cars[0], $cars[1]);
var_dump($cars);


//Delelte form associative arrays
$cars = array("brand" => "Ford", "model" => "Mustang", "year" => 1964);
unset($cars["model"]);
var_dump($cars);

//create new array without specified element
$cars = array("brand" => "Ford", "model" => "Mustang", "year" => 1964);
$newarray = array_diff($cars, ["Mustang", 1964]);
var_dump($newarray);


$cars = array("Volvo", "BMW", "Toyota");
array_pop($cars); //remove last element
var_dump($cars);

$cars = array("Volvo", "BMW", "Toyota");
array_shift($cars);  //remove first element
var_dump($cars);
?>