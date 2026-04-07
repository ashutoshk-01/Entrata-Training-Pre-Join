<?php
class Demo {
    public $data = [];

    // __construct
    public function __construct($name) {
        echo "Constructor called: $name <br>";
    }

    // __set
    public function __set($key, $value) {
        $this->data[$key] = $value;
    }

    // __get
    public function __get($key) {
        return $this->data[$key];
    }

    // __toString
    public function __toString() {
        return "Object converted to string";
    }
}

$obj = new Demo("Ashutosh");
$obj->age = 22;
echo $obj->age . "<br>";
echo $obj;
?>