
//keyword event 
 
// let inp = document.querySelector("input");
// inp.addEventListener("keydown", function() { //jevda type aapn key use karu tevda count vadhato //key was pressed
//     console.log("key was pressed");
// });

// inp.addEventListener("keyup", function() { //याचा अर्थ: जेव्हा user कुठलीही key press करून release करतो (sodto), तेव्हा ही function चालते.
//     console.log("key was released");
// });

// ----------------------------------------------------------------------------------------------------------------------------------------------------------------------

// keydown sathi default event obj check karto

// let inp1 = document.querySelector("input");
// inp1.addEventListener("keydown",function(event){

//     // console.log(event); //keyboard event print hota
    
//     console.log("key = ", event.key); //check for key ex = a
//     console.log("code = ", event.code); //check for code ex = keyA
//     console.log("key was pressed");
// });

// -----------------------------------------------------------------------------------------------------------------------------------------------------------------

// example 

let inp2 = document.querySelector("input");

inp2.addEventListener("keydown",function(event){
    console.log("code = ", event.code); //keyUp, keyDown , keyLeft, keyRight
    if(event.code=="KeyU") {
        console.log("character moves up"); //print U
    } else if (event.code=="KeyD") {
        console.log("character moves down");//print D
    } else if (event.code=="KeyL") {
        console.log("character moves left");//print L
    } else if (event.code=="KeyR") {
        console.log("character moves right");//print R
    }

});
