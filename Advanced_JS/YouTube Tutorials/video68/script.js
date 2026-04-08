console.log("Hello Ashutosh")


let BhupendraJogis = document.getElementsByClassName("box");

BhupendraJogis[2].style.backgroundColor = "green";


document.getElementById("redBox").style.backgroundColor  = "red"

document.querySelector(".box").style.backgroundColor = "orange";

document.querySelectorAll(".box").forEach( e=>{
    console.log(e);
    e.style.color = "blue";
})


e = document.getElementsByTagName("div")


// e = document.getElementsByTagName("div")
// HTMLCollection(7) [div.container, div.box, div.box, div.box, div#redBox.box, div.box, div.box, redBox: div#redBox.box]


// e[4].matches("#redBox")
// true


// e[3].matches("#redBox")
// false


// e[3].closest("#redBox")
// null


// e[3].closest(".container")
// <div class=​"container">​…​</div>​

// e[3].closest("html")
// <html lang=​"en">​<head>​…​</head>​<body>​…​</body>​</html>​


// document.querySelector(".container").contains(e[2])
// true

// document.querySelector(".container").contains(document.querySelector("body"))
// false

