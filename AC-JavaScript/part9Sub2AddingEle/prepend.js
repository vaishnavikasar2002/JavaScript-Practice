// theory = prepend 

//prepend(): append() ke ulta.Parent ke start (beginning) mein content daalta hai.
// Yeh bhi multiple nodes/text accept karta hai.

let box = document.getElementById("box");
let p = document.createElement("p");
p.textContent = "New para at start";

box.prepend(p);  // yeh paragraph sabse pehle add hoga