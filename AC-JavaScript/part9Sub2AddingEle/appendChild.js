// thetory = append child
// appendChild():Ek element ko kisi parent ke last mein add karta hai.Sirf element nodes (jaise <div>, <p>) ko hi accept karta hai.


let box = document.getElementById("box");
let p = document.createElement("p");
p.textContent = "Hello from appendChild!";
box.appendChild(p);  // box ke andar p tag last mein add hoga