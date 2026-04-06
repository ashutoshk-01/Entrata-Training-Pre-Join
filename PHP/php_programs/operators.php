<!DOCTYPE html>
<html>
<body>

<h1>Operators in PHP</h1>

<?php
  $x = 4;
  $y = 5;

  //Arithmetic operators
  echo $x + $y;
  echo $x - $y;
  echo $x * $y;
  echo $x / $y;
  echo $x % $y;
  echo $x ** $y;

  //Assignment operators
  echo $x = $y;
  echo $x += $y;
  echo $x -= $y;
  echo $x *= $y;
  echo $x /= $y;

  //Companrison Operator
  echo $x == $y;
  echo $x === $y;
  echo $x !== $y;
  echo $x <> $y;
  echo $x > $y;
  echo $x < $y;
  echo $x >= $y;
  echo $x <= $y;

  //Increament/decreament

  echo ++$x;
  echo $x++;
  echo --$y;
  echo $y--;

  //Logical operators

  echo $x and $y;
  echo $x or $y;
  echo $x xor $y;
  echo $x && $y;
  echo $x || $y;
  echo !$x;
?>

</body>
</html>