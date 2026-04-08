let a = prompt("Enter first digit")

let b = prompt("Enter second digit");


if (isNaN(a) || isNaN(b)) {
    throw SyntaxError("This is not allowed")
}
let ans = parseInt(a) + parseInt(b);
let x = 1;

function main(){

    try {
        console.log("The sum is ", ans * x);
        return true;
        
    } catch (error) {
        console.log("Error agaya bhai")
        return false;
        
    }
    finally{
        console.log("Program finished")
    }
}

let d = main()

console.log(d);