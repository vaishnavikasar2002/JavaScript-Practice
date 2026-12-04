let box = document.querySelector(".box");

box.addEventListener("mouseout",function() {
    console.log("mouseout");
    box.style.backgroundColor = "pink";
});

// keypress

let inp = document.querySelector("input");

inp.addEventListener("keypress",function() {
    alert("you pressed a key!");
  
});


//scroll event
let h2 = document.querySelector("h2");

window.addEventListener("scroll",function() {
    console.log("you are scrolling!");
  
});


//load event = not run
let h3 = document.querySelector("h3");

window.addEventListener("load",function() {
    console.log("you page fully loaded!");
  
});

// Q2

let btn = document.querySelector("button");

btn.addEventListener("click" , function() {
    btn.style.backgroundColor = "green";
});

//Q3
