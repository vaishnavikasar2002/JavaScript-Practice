//getelementbyid
// Qs1 Select a heading by its id and change its text content
let heading = document.getElementById("title");
console.log(heading);
console.dir(heading);
let changeHeading = document.getElementById("title").innerText = "Hello getElementById";
console.log(changeHeading);

// Q2 select a paragraph by its id  and change its text color to red

let paragraph = document.getElementById("para");
console.dir(paragraph);
let changePara = document.getElementById("para").style.color = "red";

//Q3 select a div by its and hide it using style.display

let divName = document.getElementById("box");
let changeDiv = document.getElementById("box").style.display = "none";

// Q4 select a n image by its id and change the image source

let source = document.getElementById("myImg");
console.dir(source);
let changeSource = document.getElementById("myImg").src = "https://static.vecteezy.com/system/resources/thumbnails/015/207/267/small/nature-and-mountain-background-majestic-carpathians-beautiful-landscape-breathtaking-view-photo.jpg";

//Q5 select a button by its id and change the buttun text

let button = document.getElementById("btn");
let chnageButton = document.getElementById("btn").innerText="follow me";

//________________________________________________________________________________________________________________________________________________________________________
// getElementByClassName

// Qs1 Select the first paragraph using its class and change its text color to green

let paraOne = document.getElementsByClassName("text");
let changeParaOne = document.getElementsByClassName("text")[0].style.color = "green";

// Q2 Select the second paragraph with the same class and change its font size

let paraTwo = document.getElementsByClassName("info");
let changeParaTwo = document.getElementsByClassName("info")[1].style.fontSize = "22px";

// Q3 Select a div using class name and hide it using style.display
let divOne = document.getElementsByClassName("box");
let changeDivOne = document.getElementsByClassName("box")[1].style.display = "none";

// Qs4 Select all element with the same class and chnage their background color using a loop 
let element = document.getElementsByClassName("item");

for(let i=0; i<element.length;i++){
    element[i].style.backgroundColor = "pink";   
}

// Qs5 select a btn using  class name and change its text to submitted 
let newBtn = document.getElementsByClassName("myBtn");
let changeNewBtn = document.getElementsByClassName("myBtn")[0].innerText= "Submitted";

// getElementByTagName(pending revision)

//________________________________________________________________________________________________________________________________________

//querySelectors
//Qs1 Use querySelector to select an element with the ID mainTitle and change its text color to red.
let myHeading = document.querySelector('#mainTitle');
let changeMyHeading = document.querySelector('#mainTitle').style.color="red";
console.log(changeMyHeading);  

//QS2 Use querySelector to select the first element with the class highlight and change its background color.
let myPara = document.querySelector('.highlight');
let changeMyPara = document.querySelector('.highlight').style.backgroundColor="green";
console.log(changeMyPara);  

//Qs3 Question: Use querySelectorAll to select all elements with class item and increase their font size

// let list  = document.querySelector('.item1');
// let changeList = document.querySelectorAll('.item1').style.fontSize="20px";
// console.log(changeList); 

//2nd way
// let changeList = document.querySelectorAll('.item1');
// changeList.forEach((item) => {
//   item.style.fontSize = "20px";
// })

// --------------------------------------------

// manipulating attribute
// QS1 Write a JavaScript program to get the href value of a link using getAttribute().
let link = document.getElementById('myLink');
console.log(link);
let getValue = link.getAttribute('href');
console.log(getValue);

//Q2 Write a program to change the src of an image using setAttribute().
let img = document.getElementById("myImg");
let setLink = img.setAttribute("src", "https://thumbs.dreamstime.com/b/environment-earth-day-hands-trees-growing-seedlings-bokeh-green-background-female-hand-holding-tree-nature-field-118143566.jpg");
console.log(setLink);

//Q3 How to use getAttribute() to find the title of a paragraph?
let para = document.getElementById("myPara");
console.log(para);
let findTitle = para.getAttribute('title');
console.log(findTitle);

//manipulating style - style property
//Q1 How do you change the text color of an element using JavaScript?
let newPara = document.getElementById('text');
let color = newPara.style.color="green";
console.log(color);

//Qs2 Write a JavaScript code to increase the font size of a paragraph when a button is clicked.
// let increseFont = document.getElementById('para').style.fontSize = "35px";
// console.log(increseFont);

// Qs3 How can you apply a background color to a div using .style in JS?
// let backgroundColor = document.getElementById('box').style.backgroundColor="red";
// console.log(backgroundColor);

//manipulating style - using classList
//Qs1  How do you add a CSS class to an element using JavaScript?
let addCls = document.getElementById("heading").classList.add("myCls");
console.log(addCls);

//Q2 What does the classList.toggle() method do? 
let toggle = document.getElementById("heading").classList.toggle("myToggle");
console.log(toggle);

//Q3 Write JavaScript code to remove a class named "hidden" from a paragraph.
// let myPara = document.getElementById("para").classList.remove("removeCls");
// console.log(myPara);