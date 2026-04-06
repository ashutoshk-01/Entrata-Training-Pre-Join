<?php

    function myMessage() {
  echo "Hello world!";
}
myMessage();



function familyName($fname) {
  echo "$fname Kirjat.<br>";
}

familyName("Ashutosh");
familyName("Narayan");
familyName("Rajshri");


function familyName1($fname, $year) {
  echo "$fname Refsnes. Born in $year.<br>";
}

familyName1("Hege", "1975");
familyName1("Stale", "1978");
familyName1("Kai Jim", "1983");


//Returning values
function sum($x, $y) {
  $z = $x + $y;
  return $z;
}

echo "5 + 10 = " . sum(5, 10) . "<br>";
echo "7 + 13 = " . sum(7, 13) . "<br>";
echo "2 + 4 = " . sum(2, 4);

//pass by reference
function add_five(&$value) {
  $value += 5;
}

$num = 2;
add_five($num);
echo $num;


//variadic function - argunment becomes an array

function sumMyNumbers(...$x) {
  $n = 0;
  $len = count($x);
  for($i = 0; $i < $len; $i++) {
    $n += $x[$i];
  }
  return $n;
}

$a = sumMyNumbers(5, 2, 6, 2, 7, 7);
echo $a;

//variadic argument should be last
function myFamily2($lastname, ...$firstname) {
  $txt = "";
  $len = count($firstname);
  for($i = 0; $i < $len; $i++) {
    $txt = $txt."Hi, $firstname[$i] $lastname.<br>";
  }
  return $txt;
}

$a = myFamily2("Doe", "Jane", "John", "Joey");
echo $a;


// <?php declare(strict_types=1); // strict requirement

// function addNumbers(float $a, float $b) : float {
//   return $a + $b;
// }
// echo addNumbers(1.2, 5.2);
// ?>


?>