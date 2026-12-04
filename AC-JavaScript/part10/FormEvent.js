//form event

// let form = document.querySelector("form");

// form.addEventListener("submit",function (event){
//     event.preventDefault(); // browser ला थांबवतो // पुढे आपण आपला custom code टाकू शकतो thodkyat as form action page vr jat nhi
//     alert("form submitted");
// });

//_____________________________________________________________________________________________________________

//extracting form data

// let form1= document.querySelector("form");
// form1.addEventListener("submit",function (event){
//     event.preventDefault();

//     let inp = document.querySelector("input");
//        console.dir(inp); // input object
//        console.log(inp.value); //form madhe innerText ch use nhi kart tya sathi value cha se karta
// });

// ---------------------------------------------------------------------------------------------------------------------------

//example ( 1time la 1 ch from run karne baki comment karne nhi tr err yeila)

// let form2 = document.querySelector("form");
// form2.addEventListener("submit", function (event) {
//   event.preventDefault();
//   let user = document.querySelector("#user"); //document.querySelector jagi aapn this pn used karu shakto
//   let pass = document.querySelector("#pass");
//   console.log(user.value);
//   console.log(pass.value);

//   alert(`Hi ${user.value}, your password is set to ${pass.value}`);
// });

// ----------------------------------------------------------------------------------------------------------------------------------------

//another way to write example

// let form3 = document.querySelector("form");
// form3.addEventListener("submit",function (event){
//     event.preventDefault();
//     console.dir(form);
//     console.log(form.elements);

//     console.log(form.elements[0]);//username=> bec 0 index ahe

// });

// ____________________________________________________________________________________________________________________________________________________________________

// More Event
// 1. Change Event - type username only in form 

let form4 = document.querySelector("form");
form4.addEventListener("submit", function (event) {
  event.preventDefault();
});

let user = document.querySelector("#user");

user.addEventListener("change", function (event) {
  console.log("Change Event");
  console.log("Final value = ", user.value);
});

// 2. Input Event

user.addEventListener("input", function (event) {
  console.log("Input event");
  console.log("Final value = ", user.value);
});


// _________________________________________________________________________________________________________

// Activity 

let inp = document.querySelector("#text");
let p = document.querySelector("p");

inp.addEventListener("input", function() {
    console.log(inp.value);
    p.innerText=inp.value;
})