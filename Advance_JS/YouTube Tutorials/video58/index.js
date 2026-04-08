function nice(name) {
    console.log("Hey " + name + " you are nice");
    console.log("Hey " + name + " you are good");
    console.log("Hey " + name + " your course is nice too");
    console.log("Hey " + name + " you are the best person I have ever met");
}

nice("Ashutosh")

function sum(a , b , c = 3)
{
    // console.log(a + b);
    return a + b + c
}


 result1 = sum(3 , 5);
 result2 = sum(3 , 9);
 result3 = sum(3 , 4, 7);

console.log("The sum of the given numbers is " + result1);
console.log("The sum of the given numbers is " + result2);
console.log("The sum of the given numbers is " + result3);


const func1 = (x)=>{
    console.log("I am a arrow funtion" + x);
}

func1(34);
func1(42);