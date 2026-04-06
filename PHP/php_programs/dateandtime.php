<!DOCTYPE html>
<html>
<body>

<?php

//date function
echo "Today is " . date("Y/m/d") . "<br>";
echo "Today is " . date("Y.m.d") . "<br>";
echo "Today is " . date("Y-m-d") . "<br>";
echo "Today is " . date("l"). "<br>";
echo date('l, F j, Y');


// automatic copyright year
// echo"Copyright: 2010-" . echo date("Y");

//time
echo "The time is " . date("H:i:s") . "<br>";
echo "The time is " . date("h:i:s a");

//timezone set
date_default_timezone_set("America/New_York");
echo "The current date and time in America/New York is " . date("Y-m-d H:i:s");

//timezone get
echo date_default_timezone_get();

//mktime return unix timestamp
date_default_timezone_set("UTC");
$d = mktime(0, 0, 0, 10, 3, 1975);
echo "October 3, 1975 was on a " . date("l", $d);

//time
echo "Now: " . time();

// Get the current Unix timestamp
$ts = time();
// Format timestamp
$curDate = date('Y-m-d H:i:s', $ts); 
echo $curDate;


$d = strtotime("10:30pm November 15 2025");
echo "Date is " . date("Y-m-d H:i:s", $d) . "<br>";

$d = strtotime("now");
echo "Date is " . date("Y-m-d H:i:s", $d) . "<br>";

$d = strtotime("+5 days");
echo "Date is " . date("Y-m-d H:i:s", $d) . "<br>";

$d = strtotime("+2 weeks 4 days 2 hours 20 seconds");
echo "Date is " . date("Y-m-d H:i:s", $d) . "<br>";

$d = strtotime("last Sunday");
echo "Date is " . date("Y-m-d H:i:s", $d);


$startdate = strtotime("Saturday");
$enddate = strtotime("+6 weeks", $startdate);

while ($startdate < $enddate) {
  echo date("M d", $startdate) . "<br>";
  $startdate = strtotime("+1 week", $startdate);
}
?>

</body>
</html>