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

//topic :then n catch
 let request = savetoDb("apna college"); //req = promise object
//  console.log(request);
request.then(() => {
    console.log("promise was resolved ");
    // console.log(request);
}).catch(() => {
    console.log("promise was rejected");
    // console.log(request);
});

//2nd way
// savetoDb("apna college")
// .then(() => {
//     console.log("promise was resolved ");
// }).catch(() => {
//     console.log("promise was rejected");
// });
