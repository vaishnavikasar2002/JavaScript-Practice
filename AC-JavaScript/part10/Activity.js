//activity  : color btn vr click kely vr rgb vaule aani to color book madhe yeil

let btn = document.querySelector("button");

btn.addEventListener("click", function (){
    // console.log("generate rondom color");
    let h3 = document.querySelector("h3");
    let randomColor = getRandomColor(); //call
    h3.innerText = randomColor;

    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;
    
    console.log("color updated");

} );

//create for color(RGB)
function getRandomColor(){
    let red=Math.floor(Math.random()*255);
    let green=Math.floor(Math.random()*255);
    let blue=Math.floor(Math.random()*255);

    let color =`rgb(${red},${green},${blue})`;
    return color;

}

// ___________________________________________________________________________

//eventlistener for element // addeventlistner aaon btn vr nhi tr element vr pn deu shakto for ex para, div, h1

let p = document.querySelector("p");
p.addEventListener("click",function(){
    console.log("para was clicked");
});

let box = document.querySelector(".box");
box.addEventListener("mouseenter",function(){
    console.log("box was hover");
});