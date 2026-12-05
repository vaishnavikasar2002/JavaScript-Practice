// topic: refactoring old code

h1 = document.querySelector("h1");

function changeColor(color,deley){
    return new Promise((resolve,reject) =>{
        setTimeout (()=>{
            h1.style.color=color;
            resolve("color changed!");
        },deley);
    });
}

changeColor("red",1000).then(()=>{
    console.log("red color was completed");
    return changeColor("blue",1000);
}).then(()=>{
    console.log("blue color was completed");
    return changeColor("green",1000);
}).then(()=>{
    console.log("green color was completed");
    return changeColor("pink",1000);
}).then(()=>{
    console.log("pink color was completed");
    return changeColor("black",1000);
}).then(()=>{
    console.log("black color was completed");
});