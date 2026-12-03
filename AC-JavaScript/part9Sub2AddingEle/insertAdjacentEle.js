
//theory = insertAdjacentElemet

// insertAdjacentElement():  Kisi bhi element ke as-paas ek naya element insert karta hai.
// Aap specify kar sakte ho kahan insert karna hai using:
// "beforebegin" – target ke pehle
// "afterbegin" – target ke andar sabse pehle
// "beforeend" – target ke andar sabse last mein
// "afterend" – target ke baad


let box = document.getElementById("box");
let newDiv = document.createElement("div");
newDiv.textContent = "Inserted Div";

box.insertAdjacentElement("beforebegin", newDiv); // box ke pehle insert hoga