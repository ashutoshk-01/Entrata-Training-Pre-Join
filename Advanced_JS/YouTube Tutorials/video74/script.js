let button = document.getElementById("btn");

button.addEventListener("click" , ()=>{
    //alert("You have clicked a link");

    document.querySelector(".box").innerHTML = "<b>Yayy you are clicked</b> Enjoy your click"
})


button.addEventListener("dblclick" , ()=>{
    //alert("You have clicked a link");

    document.querySelector(".box").innerHTML = "<b>Yayy you are clicked</b> Enjoy your click"
})


button.addEventListener("contextmenu" , ()=>{
    alert("Dont hack us by right click please.")
})


document.addEventListener("keydown" , (e)=>{
      console.log(e);
})