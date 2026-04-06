<!DOCTYPE html>
<html lang="en">
<body>
    <?php
    echo "Hello";
    echo("Hello");


    echo "<h1>Welcome to Entrata!</h1>";
    echo "Hello world!<br>";
    echo "I'm about to learn PHP!<br>";
    echo "This ", "string ", "was ", "made ", "with multiple parameters.";
    

    //Using double quotes
    $txt1 = "Learn PHP";
    $txt2 = "W3Schools.com";

    echo "<h2>$txt1</h2>";
    echo "<p>Study PHP at $txt2</p>";
    
    //Using single quotes
    $txt1 = "Learn PHP";
    $txt2 = "W3Schools.com";

    echo '<h2>' . $txt1 . '</h2>';
    echo '<p>Study PHP at ' . $txt2 . '</p>';
    ?>

</body>
</html>