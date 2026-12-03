
//append = append(): appendChild() ki tarah hi parent ke last mein content daalta hai.
// Lekin iska advantage hai ki yeh:
// text nodes bhi accept karta hai.
// multiple nodes ko bhi ek saath daal sakta hai

let box = document.getElementById("box");
let p1 = document.createElement("p");
p1.textContent = "First para";

let p2 = document.createElement("p");
p2.textContent = "Second para";
box.append(p1, p2, " - This is a text"); // sab kuch ek saath add ho jayega