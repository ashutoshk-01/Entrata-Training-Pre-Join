<?php

define("GREETING", "Welcome to W3Schools.com!");
echo GREETING;


function myTest() {
  define("greet", "Welcome to W3Schools.com!");
}
myTest();
echo greet;

const GREETING1 = "Welcome to W3Schools.com!";
echo GREETING1;

//Array constants
// Using define()
define("CARS", array("Volvo", "BMW", "Toyota"));
echo CARS[0];

// Using const
const ANIMALS = array("Cat", "Dog", "Horse");
echo ANIMALS[1];
?>