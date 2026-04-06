<!DOCTYPE html>
<html>
    <body>      
    <?php
    
    $x = 5; // global scope

    function myTest() {
    // using x inside this function will not work
    echo "Variable x inside function is: $x";
    }
    myTest();

    echo "Variable x outside function is: $x";
        ?>
    </body>
</html>