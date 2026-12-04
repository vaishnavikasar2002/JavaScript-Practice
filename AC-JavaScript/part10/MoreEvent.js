
//more events
//1.change event => innitial and final state chya madhely state la track karta means output madhe me vaishnavi punra name lihily aani click kely vr track hoila 

// let form = document.querySelector("form");
// form.addEventListener("submit",function (event){
//     event.preventDefault();

// });

// let user = document.querySelector("#user");

// user.addEventListener("change",function(){
//     console.log("change event");
//     console.log("final value = " , user.value );
// });
// ________________________________________________________________________________________________________

//2.input event => jar me a jati type kela tri ti track karta 
// let form1 = document.querySelector("form");
// form1.addEventListener("submit",function (event){
//     event.preventDefault();

// });

// let user1 = document.querySelector("#user");
// user1.addEventListener("input",function(){
//     console.log("input event");
//     console.log("final value = " , user1.value );
// });

//_____________________________________________________________________________________________________________________________________________

// activity = using change n input
let inp = document.querySelector("#text");
let p = document.querySelector("p");

inp.addEventListener("input",function() {
    console.log(inp.value);
    p.innerText = inp.value; //innerText chi value para madhe jate
});