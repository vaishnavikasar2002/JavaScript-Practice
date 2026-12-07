h1 = document.querySelector("h1");

function changeColor(color,deley){
    return new Promise((resolve,reject) =>{
        setTimeout (()=>{
            let num = Math.floor(Math.random() * 10) + 1;
            if (num > 3){
                reject("promise rejected");
            }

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
    }
    
    let a = 5;
    console.log(a);
    console.log("new number = ", a + 3);
        
    // in console => // demo() la call karne
}
