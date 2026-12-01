//event bubbling = not run
// let div = document.querySelector("div");
// let ul = document.querySelector("ul");
// let lis = document.querySelectorAll("li");

// div.addEventListener("click",function(){
//     console.log("div was clicked");
// });

// ul.addEventListener("click", function(event){
//     event.stopPropagation();
//     console.log("ul was clicked");
// });

// for(li of lis) {
//     li.addEventListener("click",function(event){
//         event.stopPropagation();
//         console.log("li was clicked");
//     });
// }

//activity
// let btn = document.querySelector("button");
// let ul = document.querySelector("ul");
// let inp = document.querySelector("input");

// btn.addEventListener("click" , function () {
//     let item = document.createElement("li");
//     item.innerText=inp.value;

//     let delBtn = document.createElement("button");
//     delBtn.innerText="delete";
//     delBtn.classList.add("del");

//     item.appendChild(delBtn);
//     ul.appendChild(item);
//     inp.value=""; 

// });

// ul.addEventListener("click" , function (event){
//   if(event.target.nodeName == "BUTTON") {
//     let listItem = event.target.parentElement;
//     listItem.remove();
//     console.log("delete");
//   } 
// });

// he nhi ye code madhe  btn creeate kely vr apply nhi hot ye so mg varchi method ne karaych 
// let delBtns = document.querySelectorAll(".del");
// for(delBtn of delBtns) {
//     delBtn.addEventListener("click",function () {
//         let par = this.parentElement;
//         console.log(par);
//         par.remove();
//     });
// }

