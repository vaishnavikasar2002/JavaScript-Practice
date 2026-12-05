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

// topic: promises chaining             //callback hell aani ha code same work karto 
savetoDb("apna college")
.then(() => {
    console.log("data1 saved"); 
    return savetoDb("helloworld")
    })
    .then(()=>{
        console.log("data2 saved");
        return savetoDb("vaishnavi")
    })
    .then(()=>{
        console.log("data3 saved");
    })
    .catch(() => {
    console.log("promise was rejected");
    });