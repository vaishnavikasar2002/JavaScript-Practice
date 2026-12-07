//topic : async function

async function greet () {
    // throw ("some error ");   
    return "hello!";
}  // in console => greet() => output => promise return karto aani fulfilled promise return karto je me return chi  line dili nhi tr error return karel

// greet fun vr then and catch use kela
greet()
.then((result)=>{
    console.log("promise was succesfull");
    console.log("result was :", result);
}).catch((err)=>{
    console.log("promise was rejected with error:",err);
});

//arrow function => chya he pudhe async fun lihila tri promise return karto
let demo = async() => {
    return 5;
}
// in console = demo() la call karaych