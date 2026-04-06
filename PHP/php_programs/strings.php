<?php
echo "Hello";
echo 'Hello';

$x = "John";
echo "Hello $x"; // Returns Hello John

$x = "John";
echo 'Hello $x'; // Returns Hello $x


// Using double quotes
$x = "John";
echo "Hello $x\n";
echo "\tHow are you?\n";

// Using single quotes
$x = 'John';
echo 'Hello $x\n';
echo '\tHow are you?\n';


echo strlen("Hello world!"); //length of the string


echo str_word_count("Hello world!"); //count the words in the string

$txt = "I really love PHP!";
var_dump(str_contains($txt, "love"));  //return true

$txt = "I really love PHP!";
var_dump(str_contains($txt, "Love")); //return false

echo strpos("Hello world!", "world"); //Search for the text "world" in the string "Hello world!"

$txt = "I really love PHP!";
var_dump(str_starts_with($txt, "i really")); //check starts with

$txt = "I really love PHP!";
var_dump(str_ends_with($txt, "PHP!")); //check the string end with substring provided


//modification of strings in PHP

    $x = "Hello World!";
    echo strtoupper($x);

    $x = "Hello World!";
    echo strtolower($x);

    $x = "Hello World!";
    echo str_replace("World", "Dolly", $x);

    $x = "Hello World!";
    echo strrev($x);  //reverse the string

    $x = "    Hello World! ";
    echo trim($x); //Remove any whitespace from the beginning or the end

    $x = "Hello lovely World!";
    $y = explode(" ", $x);
    //Use print_r() to display the result
    print_r($y);


    //String concatenation

    $x = "Hello";
    $y = "World";
    $z = $x . $y;  //HelloWorld
    echo $z;

    $x = "Hello";
    $y = "World";
    $z = $x . " " . $y; //Hello World
    echo $z;

    $x = "Hello";
$y = "World";
$z = "$x $y";
echo $z;
?>