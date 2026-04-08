console.log("Welcome to my video 71")


// document.querySelector(".box").innerHTML
// 'I am a box'


// document.querySelector(".container")
// <div class=​"container">​…​</div>​


// document.querySelector(".box").outerHTML
// '<div class="box">I am a box</div>'

// document.querySelector(".container").innerText
// 'I am a box\nI am a box'

// document.querySelector(".box").innerText
// 'I am a box'



    

// document.querySelector(".box").removeAttribute("style")

// document.querySelector(".box").attributes

// let div = document.createElement("div");

// div.setAttribute("class" , "created");
// div.setAttribute("style" , "color : blue "  );

// div.innerHTML = "I have been <b> inserted.</b>"
// document.querySelector(".container").append(div);

let cont = document.querySelector(".container");
cont.insertAdjacentHTML("beforeend" , "<p>I am under water . Please help me here to much pressure.</p>");
cont.insertAdjacentHTML("afterend" , "<p>I am under water . Please help me here to much pressure.</p>");