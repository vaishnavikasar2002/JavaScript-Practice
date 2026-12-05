h1 = document.querySelector("h1");

//1st method
// h1.style.color = "red";

//2nd method
// setTimeout(()=>{
//     h1.style.color="red";
// },1000);

// setTimeout(()=>{
// h1.style.color="blue";
// },2000);

// setTimeout(()=>{
//     h1.style.color="green";
//     },3000);


// 3rd method
// function changeColor(color,deley){
//     setTimeout (()=>{
//         h1.style.color=color;
//     },deley);
   
// }
// changeColor("red",1000);
// changeColor("pink",2000);
// changeColor("blue",3000);

// 4th method => = good way to work
function changeColor(color,deley,nextColorChange){
    setTimeout (()=>{
        h1.style.color=color;
        if(nextColorChange) nextColorChange();
    },deley);
   
}
changeColor("red",1000, () =>{
    changeColor("pink",1000, () => {
        changeColor("blue",1000, () => {
            changeColor("green",1000, () => {

            });
        });

    });
    
});    // callback nesting called callback Hell
