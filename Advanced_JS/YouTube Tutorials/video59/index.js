console.log("Welcome to the faulty calculator");

function calculate(a , b , operation) {
    if(Math.random() < 0.1)
    {
        if(operation == "+")
        {
            return a - b;
        }
        else if(operation == "-")
        {
            return a / b;
        }
        else if(operation == "*")
        {
            return a + b;
        }
        else if(operation == "/")
        {
            return a ** b;
        }
    }
    else
    {
        if(operation == "+")
            {
                return a + b;
            }
            else if(operation == "-")
            {
                return a - b;
            }
            else if(operation == "*")
            {
                return a * b;
            }
            else if(operation == "/")
            {
                return a / b;
            }
    }
}


let a = 20;
let b = 10;


result1 = calculate(a , b , "+")
result2 = calculate(a , b , "-")
result3 = calculate(a , b , "*")
result4 = calculate(a , b , "/")
console.log("The result 1 is " + result1);
console.log("The result 1 is " + result2);
console.log("The result 1 is " + result3);
console.log("The result 1 is " + result4);