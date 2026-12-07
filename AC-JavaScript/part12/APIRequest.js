let url = "https://catfact.ninja/fact";

// 1st apl request

// fetch( url)
// .then((res)=>{
//     // console.log(res.json()); //readble form
//     return res.json();
//     })
//     .then((data)=>{
//         console.log("data1 = " , data);
//         return fetch(url);
//     })
//     .then ((res)=> {
//     return res.json();
//     })
//     .then((data2)=>{
//         console.log("data2 = " , data2);
//     })
//      .catch ((err)=>{
//     console.log("ERROR -" , err);
// });

//fetch with async - await 
async function getFacts() {
    try{
        let res = await fetch(url);
        let data = await res.json();
        console.log(data); 
    } catch (e) {
        console.log("error -",e);
    }
    console.log ("bye!");
}

