// not a good way to write

// let btn = document.querySelector("button");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");
// let p2 = document.querySelector("p2"); 

// btn.addEventListener("click",function(){
//     console.console(this); //print => <btn>click me </btn>
//     console.dir(this)' //print => btn cha object print hota
//     console.dir(this.innerText);//print => click me
//     this.style.backgroundColor = "red";
//     });// print => background color changed

// h1.addEventListener("click",function(){ 
//     console.dir(this.innerText); //print = click kely iiner text yeto and color red hoto
//     this.style.backgroundColor = "red";
// });

// h3.addEventListener("click",function(){ 
//     console.dir(this.innerText); //print = click kely iiner text yeto and color red hoto
//     this.style.backgroundColor = "red";
// });

// p2.addEventListener("click",function(){ 
//     console.dir(this.innerText); //print = click kely iiner text yeto and color red hoto
//     this.style.backgroundColor = "red";
// });

// ---------------------------------------------------------------------------------------------------------------------

// good way to write

let btn = document.querySelector("button");
let h1 = document.querySelector("h1");
let h3 = document.querySelector("h3");
let p2 = document.querySelector("p2");

function changeColor(){
   
    console.dir(this.innerText);
    this.style.backgroundColor="red";
}

h1.addEventListener("click",changeColor);

h3.addEventListener("click",changeColor);

p2.addEventListener("click",changeColor);

btn.addEventListener("click", changeColor);

//____________________________________________________________________________________________________________________________________________________________________________________________

