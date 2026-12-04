//aletr
let btn1 = document.querySelector('button');


function myFirstButton() {
    alert("I Am Vaishnavi Kasar");
}
btn1.onclick = myFirstButton;


//double click
let myDiv = document.querySelector('div');

function changedDiv() {
    myDiv.style.backgroundColor= "red";
    console.log("the chnaged color green to red");
}
myDiv.ondblclick = changedDiv;


// addeventListener

let btn2 = document.querySelectorAll('button');

for( let btn of btn2){
    btn.addEventListener("mouseenter",keyOne);
    btn.addEventListener("mouseenter",keyTwo);
}

function keyOne() {
    console.log("this is key of omkar bike")
}

function keyTwo() {
    console.log("this is key of kasar family")
}