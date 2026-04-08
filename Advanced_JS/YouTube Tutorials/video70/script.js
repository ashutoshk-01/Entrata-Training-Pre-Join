// console.log("Welcome to Exercise 12");


// let a = Math.random();


// // let ak = document.getElementsByClassName("box");

// if (a < 0.4) {
//     document.querySelectorAll(".box").forEach(e => {
//         // console.log(e);
//         let b = Math.random();

//         if (b < 0.4) {
//             e.style.color = "orange";
//             e.style.backgroundColor = "pink"

//         }
//         else if (b > 0.4 && b < 0.8) {
//             e.style.color = "black";
//             e.style.backgroundColor = "green"
//         }
//         else {
//             e.style.color = "red";
//             e.style.backgroundColor = "purple"
//         }

//     })
// }
// else if (a > 0.4 && a < 0.8) {
//     document.querySelectorAll(".box").forEach(e => {
//         let b = Math.random();

//     if (b < 0.4) {
//        e.style.color = "black";
//         e.style.backgroundColor = "green"

//     }
//     else if (b > 0.4 && b < 0.8) {
        
//          e.style.color = "orange";
//         e.style.backgroundColor = "pink"
//     }
//     else {
//         e.style.color = "red";
//         e.style.backgroundColor = "purple"
//     }
//     })
// }
// else {
//     document.querySelectorAll(".box").forEach(e => {
//         let b = Math.random();

//     if (b < 0.4) {
//         e.style.color = "orange";
//        e.style.backgroundColor = "pink"
        
//     }
//     else if (b > 0.4 && b < 0.8) {
        
//         e.style.color = "grey";
//          e.style.backgroundColor = "red"
//     }
//     else {
//         e.style.color = "voilet";
//         e.style.backgroundColor = "maroon"
//     }
//     })
// }


console.log("script.js initializing");


let boxes = document.getElementsByClassName("box");



console.log(boxes);

function getRandomColor()
{
    let val1 = Math.ceil(Math.random() * 255);
    let val2 = Math.ceil(Math.random() * 255);
    let val3 = Math.ceil(Math.random() * 255);

    return `rgb(${val1} , ${val2} , ${val3})`;
}

Array.from(boxes).forEach(e=>{
    e.style.backgroundColor = getRandomColor();
    e.style.color = getRandomColor();
})