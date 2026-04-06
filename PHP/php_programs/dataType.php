<?php

    $x = 5;
    var_dump($x); // dumps int(5)

    //integer
    $x = 5985;
    var_dump($x);

    //float
    $x = 10.365;
    var_dump($x);

    //bool
    $x = true;
    var_dump($x);

    //array
    $cars = array("Volvo","BMW","Toyota");
    var_dump($cars);

    //object
    class Car {
    public $color;
    public $model;
    public function __construct($color, $model) {
        $this->color = $color;
        $this->model = $model;
    }
    public function message() {
        return "My car is a " . $this->color . " " . $this->model . "!";
    }
    }
    
    $myCar = new Car("red", "Volvo");
    var_dump($myCar);


    //NULL
    $x = "Hello world!";
    $x = null;
    var_dump($x);

    //changing the datatype
    $x = 5;
    var_dump($x);

    $x = "Hello";
    var_dump($x);

    $x = 5;
    $x = (string) $x;
    var_dump($x);
?>