// savetoDb("apna college",() => { //passed data = apna clg //1st data
//     console.log("sucess: your data was saved");
//     savetoDb("hello world",()=>{ //2nd ddata
//         console.log("scucess2: data saved");
//         savetoDb("vaishnavi",()=>{
//             console.log("scucess 2: data saved");
//         },() => {
//             console.log("failire 3: weak connection");
//         });
//     }, () => {
//         console.log("failur2: weak connection");
//      }
//     );
//     },
//         ()=>{
//     console.log("failure: week connection, data  not saved");
//     });

function savetoDb(data){
   return new Promise((resolve,reject)=> {
       let internetSpeed = Math.floor(Math.random() * 10) + 1;
       if(internetSpeed > 4) {
        resolve("success : data was saved");
       } else {
        reject("failure : weak connection");
       }
   });
}

console.log(savetoDb("apna clg"));