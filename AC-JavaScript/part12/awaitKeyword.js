
//topic: await keyword 

// function getNum() {
// //    console.log(5);
// return new Promise((resolve,reject) =>{
//     setTimeout(() =>{
//      let num = Math.floor(Math.random() *10) + 1;
//      console.log(num);
//      resolve();
//     },1000);
    
// });
// }

// //function jar async asel trch await keyword use karu shakto
// async function demo() {
// await getNum();
// await getNum();
// await getNum();
// await getNum();
// await getNum();
// await getNum();
// getNum();
// } //in console => demo() la call karne

// ------------------------------------------------------------------------------------------

//1st method using await n async function 
// Example
h1 = document.querySelector("h1");

function changeColor(color,deley){
    return new Promise((resolve,reject) =>{
        setTimeout (()=>{
            h1.style.color=color;
            console.log("color changed to", color);
            resolve("color changed!");
        },deley);
    });
}

async function demo(){
    try{
        await changeColor("red",1000);
        await changeColor("green",1000);
        await changeColor("blue",1000);
        await changeColor("orange",1000);
        await changeColor("pink",1000);
    } catch (err) {
        console.log("error caught");
        console.log(err);
    }// in console => // demo() la call karne
    
//  -----------------------------------------------------------------------------------------------------------

//2nd method using callback hell {same output}

// h1 = document.querySelector("h1");

// function changeColor(color,deley){
//     return new Promise((resolve,reject) =>{
//         setTimeout (()=>{
//             h1.style.color=color;
//             console.log("color changed to", color);
//             resolve("color changed!");
//         },deley);
//     });
// }
// changeColor("red",1000)
//     .then(()=> {
//         console.log( "red color was completed");
//         return chnageColor("green",1000);
//     }).then(()=> {
//         console.log( "yellow color was completed");
//         return chnageColor("blue",1000);
//     }).then(()=> {
//         console.log( "green color was completed");
//         return chnageColor("pink",1000);
//     }).then(()=> {
//         console.log( "black color was completed");
       
//     });

}