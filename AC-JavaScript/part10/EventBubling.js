// css style uncomment kar
let div = document.querySelector('div');
let ul = document.querySelector('ul');
let list = document.querySelectorAll('li');

div.addEventListener("click",function() {
    console.log("div was clicked");
})  

// // ul click kely vr div n ul 2ni print hota tyasathi aaplyla - ()madhe (event) aani event.stopPropagation() use karav lagel mg flt ul print hoil tyach pararent print honar nhi
ul.addEventListener("click",function(event) { 
    event.stopPropagation();
    console.log("ul was clicked");
}) 

for (li of list){
    li.addEventListener("click",function(event) {
    event.stopPropagation();
    console.log("li was clicked");
}) 
}

// -----------------------------------------------------------------------------------------------------------------------

// Activity

// let btn = document.querySelector('button');
// let ul = document.querySelector('ul');
// let inp = document.querySelector('input');

// btn.addEventListener("click",function() {
//     // console.log("Task Added");

//     let item = document.createElement("li");
//     item.innerText =inp.value;

//     let delbtn = document.createElement("button");
//     delbtn.innerText = "delete";
//     delbtn.classList.add("delete");

//     item.appendChild(delbtn);
//     ul.appendChild(item);
//     inp.value = ""; //reset karnya sathi = (input) madhe enter task lihily  vr add task kela tri te task show hoych mg te sarkh cut lagaych mhanun te delete karnya sathi empty string use keli
// });


