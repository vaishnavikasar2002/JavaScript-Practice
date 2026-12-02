// topic : getElementByClassName

let smallImages = document.getElementsByClassName ("oldImg");// inconsole

for(let i=0;i<smallImages.length;i++) {
    console.dir(smallImages[i].src);
};

// _________________________________________________________________________________________________________________________________

// topic : getElementByTagName
document.getElementsByTagName("p"); //inconsole

//_________________________________________________________________________________________________________________________________________

//query Selectors:

console.dir(document.querySelector("h1"));
console.dir(document.querySelector("#description"));
console.dir(document.querySelector(".oldImg"));
console.dir(document.querySelector("div a"));//a.boxLink
console.dir(document.querySelectorAll("div a")); //all a tag

// _____________________________________________________________________________________________________________________________________________________

//setting content in obj
// inner text => only visible on screen
let para3 = document.querySelector('p');
console.dir(para3);
let show1 = document.querySelector('p').innerText;
console.log(show1);

//inner Html +> same text with u show html markup
let para4 = document.querySelector('p');
console.dir(para4);
let show2 = document.querySelector('p').innerHTML;
console.log(show2);

//textCOntent => actually aapn jo code html madhe lihila  to disto
let para5 = document.querySelector('p');
console.dir(para5);
let show3 = document.querySelector('p').textContent;
console.log(show3);


// _____________________________________________________________________________________________________________________________________________________________

// manipulating attribute

// Q1
let imgg = document.querySelector('img');
console.log(imgg);
let getAtrr = imgg.getAttribute('id');
console.log(getAtrr);
let setAtrr = imgg.setAttribute('id','newimg');
console.log(setAtrr);//id and class name change kartana lakshat thevaycha karn css styling nighun jate

//_________________________________________________________________________________________________________________________________

//manipulating style 
// A. style property using inline css
//Qs1 
let paragraph = document.getElementById('description');
console.log(paragraph);
let stylePara = paragraph.style.color="blue";

//Q2
let links = document.querySelectorAll(".box a"); 
for(link of links) {  //1st way = good to use
    link.style.color = "red";
}

// for (let i = 0; i < links.length; i++){ //2nd way
//     links[i].style.color = "green";
// }

// _______________________________________________________________________________________________________________________________________________

// B. using classList
let img = document.querySelector('img');
console.log(img.classList);

let heading = document.querySelector('h1');
console.log(heading.classList);//empty class
console.log(heading.classList.add("blue")); // to add new class
console.log(heading.classList.add("underline"));
console.log(heading.classList.remove("blue"));// to remove class

//or
// let setAtrrr= heading.setAttribute('class','blue');
// console.log(setAtrrr);//blue //underline nighun jate 1 ka veles 1 ch kam karto

let list = img.classList;
console.log(list);

let check = img.classList.contains("underline");//to check if class exists
console.log(check);

console.log(heading.classList.toggle("blue"));//to toggle between add & remove

//------------------------------------------------

// navigation

let head = document.querySelector('h4');
let parent = head.parentElement; //parentElement
console.log(parent);

let box = document.querySelector('.box'); //chidren
console.log(box);
let count = box.childElementCount;
console.log(count);//2

let ulList = document.querySelectorAll('ul');
console.log(ulList);
console.log("vaishnavi");
let countUl = box.childElementCount;
console.log(countUl);

//perviousElementSibling-nextElementSibling

// navigation file

//-----------------------------------------------------------------------------------------------------------

//addting element = sub part 2



// -----------------------------------------------------

//practice Qs

let para1 = document.createElement('p');
para1.innerText="hey i am red";
document.querySelector('body').append(para1);

para1.classList.add('red');

let h3= document.createElement('h3');
h3.innerText="hey i am blue";
document.querySelector('body').append(h3);

h3.classList.add('blue');

let div = document.createElement("div");
let h1 = document.createElement("h1");
let para2 = document.createElement('p');

h1.innerText="hey i am div";
para2.innerText="ME TOO";

div.append(h1);
div.append(para2);
div.classList.add('box');

document.querySelector('body').append(div);

// practices part9
//que 1

let button = document.createElement("button");
let input = document.createElement("input");
button.innerText="Click Me";

document.querySelector("body").append(input);
document.querySelector('body').append(button);

//que 2
button.setAttribute("id","btn");
input.setAttribute("placeholder","username");

//que 3
let btn = document.querySelector("#btn");
btn.classList.add("btnStyle");

//Q 4  

let h2 = document.createElement("h1");
h2.innerHTML = "<u>DOM Practices</u>";
document.querySelector("body").append(h2);


//Q5
let p = document.createElement("p");
p.innerHTML="Apna College <b> Delta</b> Practice";
document.querySelector('body').append(p);




