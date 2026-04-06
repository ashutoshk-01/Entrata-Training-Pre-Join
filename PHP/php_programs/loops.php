<?php


$i = 1; // Initialize counter
while ($i < 6) { // Check condition
  echo $i; // Execute code
  $i++; // Increment counter
}


$i = 1;
while ($i < 6) {
  if ($i == 3) break;
  echo $i;
  $i++;
}


$i = 0;
while ($i < 6) {
  $i++;
  if ($i == 3) continue;
  echo $i;
}


$i = 1;
while ($i < 6):
  echo $i;
  $i++;
endwhile;

//do while

$i = 1;

do {
  echo $i;
  $i++;
} while ($i < 6);

//for loop

for ($x = 0; $x <= 10; $x++) {
  echo "The number is: $x <br>";
}


for ($x = 10; $x >= 0; $x--) {
  echo "The number is: $x <br>";
}


for ($x = 0; $x <= 10; $x++) {
  if ($x == 3) break;
  echo "The number is: $x <br>";
}

for ($x = 0; $x <= 10; $x++) {
  if ($x == 3) continue;
  echo "The number is: $x <br>";
}

//foreach loop

$members = array("Peter"=>"35", "Ben"=>"37", "Joe"=>"43");

foreach ($members as $key => $value) {
  echo "$key : $value <br>";
}

class Car {
  public $color;
  public $model;
  public function __construct($color, $model) {
    $this->color = $color;
    $this->model = $model;
  }
}

$myCar = new Car("red", "Volvo");

foreach ($myCar as $x => $y) {
  echo "$x: $y <br>";
}

$colors = array("red", "green", "blue", "yellow");

foreach ($colors as $x) {
  if ($x == "blue") break;
  echo "$x <br>";
}
?>