console.log("Harry is a hacker");

console.log("Rohan is a hecker");


setTimeout(()=>{
    console.log("I am inside the timeout");
} , 0)

console.log("The End");

const callback = (arg) => {
    console.log(arg);
}
 
const loadScript = (src , callback) => {
    let sc = document.createElement("script");

    sc.src = src;

    sc.onload = callback("Ashutosh");

    document.head.append(sc);
}

loadScript("https://cdnjs.cloudflare.com/ajax/libs/prism/9000.0.1/prism.min.js" ,callback )