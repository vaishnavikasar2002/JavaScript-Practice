let btn = document.querySelector("button");
let url2 = "https://dog.ceo/api/breeds/image/random";


//topic: dopicture API
// btn.addEventListener("click" , async() => {
//     let link = await getImage();
//     // console.log(link);
//     let img = document.querySelector("#result");
//     img.setAttribute("src",link);
//     console.log(link);
// });



// async function getImage() {
//     try{
//         let res = await axios.get(url2);
//         return res.data.message;
//         } catch (e) {
//         console.log("error -", e);
//         return "No Image Found";
//         }
// }

// topic : sending headers

// const url = "https://icanhazdadjoke.com/";

// async function  getJokes() {
//     try {
//         const confi = {headers:{Accept : "application/json"}};
//         let res = await axios.get(url,confi);
//         console.log(res.data);
//  } catch (err) {
//     console.log(err);
//  }
// }


//topic : using axios 
// btn.addEventListener("click" , async() => {
//     // console.log("button waas clicked");
//     let fact=  await getFacts();
//     console.log(fact);
//     let p = document.querySelector("#result");
//     p.innerText  = fact ;
// });

// let url = "https://catfact.ninja/fact";

// async function getFacts() {
//     try{
//         let res = await axios.get(url);
//        return res.data.fact;
//         } catch (e) {
//         console.log("error -", e);
//         return "No Fact Found";
//         }
// }

//topic: updating query string
let url3 = "http://universities.hipolabs.com/search?name=middle";
let btn1 = document.querySelector("button");

btn1.addEventListener("click", async () => {
    // console.log("button was clicked");
    let country = document.querySelector("input").value;
    console.log(counrty);
    getColleges(counrty);
});  

// let counrty = "nepal";

async function  getColleges(counrty) {
    try {
        let res = await axios.get(url3+counrty);
        console.log(res);
    } catch (e) {
        console.log("error : ", e);
        return [];
    }
}