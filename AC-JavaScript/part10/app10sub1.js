//Dom Event = onclick and onmouseenter

let btn1 = document.querySelector("button");
console.dir(btn1);

btn1.onclick = function(){
    console.log("button was clicked");
};

//alter pn use karu shkato
// asha prakare vegla fun pn create karu shakto

// function sayHello(){
//     alert("button one!");
// }
// btn1.onclick=sayHello;


// ------------------------------------------------------------

// multiple btn  

// let btn2 = document.querySelectorAll("button");

// for(btn of btn2) {
//     btn.onclick = helloEveryOne;
//     // console.dir(btn); // output= btn obj yete
// }
// function helloEveryOne(){
//     alert("button 2 anyone click me!");
// }

// --------------------------------------------------------------------------

// onmousenter    //only single btn

// let btn3 = document.querySelector("button");

// // console.dir(btn3); 
// btn3.onmouseenter = function(){
//     console.log("button 3 was entered");
// };

// ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//multiple btn

// let btn3 = document.querySelectorAll("button");
// for(btn of btn3) {
//     btn.onmouseenter = multipleBtn;
// }
// function multipleBtn(){
//     console.log("button 3 anyone click me!");
// }

// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// // addEventListener =>  btn vr click kely vr fkt vaishnavi print hota , btn vr click kely vr multiple function run hoyla have mhanun tya sathi addeventlistener cha use kela jato

// let btn4 = document.querySelectorAll("button");

// for(btn of btn4) {
//     btn1.onclick = sayHello;               
//     btn1.onclick = sayName;

//     };

// function sayHello(){
//     alert("Hello!");
// }

// function sayName(){
//     alert("Vaishnavi!");
// }

// -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// //Qs for addeventlistener =>btn vr click kely vr fkt vaishnavi print hota , btn vr click kely vr multiple function run hoyla have mhanun tya sathi addeventlistener cha use kela jato

let btn4 = document.querySelectorAll("button");

for(btn of btn4) {
 
    //alter 
    // btn.addEventListener("click",sayHello);
    // btn.addEventListener("click",sayName);
    // btn.addEventListener("click",surName);

    //bdl click - uncomment kela tr alter che comment karne teva run hoil dbl click
    btn.addEventListener("dblclick", function(){                
        console.log("you button 4 clicked me");
    });
} 

function sayHello(){
    alert("Hello!");
}

function sayName(){
    alert("Vaishnavi!");
}

function surName(){
    alert("Pawar!");
}

// --------------------------------------------------------------------------------------------------


// multiple element

// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");
// let p2 = document.querySelector("p2"); 

// function changeColor(){
//     console.dir(this.innerText);
//     this.style.backgroundColor="red";
// }
// h1.addEventListener("click",changeColor);

// h3.addEventListener("click",changeColor);

// p2.addEventListener("click",changeColor);

// -----------------------------------------------------------------------------------------------------------------------------------------------


