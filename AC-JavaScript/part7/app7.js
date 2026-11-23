//this keyword
const student  = {
    name :"vaishnavi",
    age: 22,
    eng: 50,
    math :88,
    phy: 77,
    bio :55,

    //jar aapn 1 khadi op banavli aani tyachya madhe 1 method use keli aani tya method madhe obj chi property use keli tr ti acces karnya sathi this cha use hota ==> obj student aahe method getAvg ahe 
    getAvg(){
        console.log(this); //hya fun madhe this uyog mhanje student obj ahe
        let avg =(this.eng + this.math + this.phy)/3;
        console.log(`${this.name} got avg marks = ${avg}`);
    }
}
student.getAvg();

// pn tyach funtion la aapn baher print kela
// function getAvg(){
//         console.log(this); //print window (obj) ahe 
//     }

//______________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________________

//try and catch 
// console.log(a); //error aaly ntr pudhe code excute hot nhi mg to code run karnya sathi try catch use karto

console.log("hello mauu");
// let a = 10; //uncomment kela tr 10 print hoil and comment asla tr ReferenceError: a is not defined
console.log("hello rahul");

try {
    console.log(a); //error nasel tr print hoil 10 ,,,err asel tr catch stml print hoil
} catch (err) {
    console.log("caught an error ..a is not define");
    console.log(err); // jar aapn catch tyach pudhe (err) he define kela tr - ky err hota te print hot - refrences 
}
console.log("hello chetan");

//___________________________________________________________________________________________________________________________________________________________________________________________________________

//miscellaneous topic => arrow function 
//Q1

const sum =  (a,b) =>{
    console.log(a+b);
};//in console sum(3,4) = 7 
sum(3,4);

//Q2
const cube = (n) =>{
    return n*n*n;
};// cube (2) = 8
console.log(cube (2));

//Q3
const pow = (a,b) => {
    return a**b;
}
console.log(pow(2,4));

// ------------------------------------------------------------------------------------------------------------------------

//implicity fun
const mul =(a,b) =>(a*b);
console.log(mul(3,3));

// ---------------------------------------------------------------------------------------------------------------------------------

//set timeout function
console.log("hi there");
setTimeout (() => {
    console.log("apna college");
},4000);
console.log("welcome to ");

//___________________________________________________________________________________________________________

//set interval function 
let id = setInterval(()=>{
    console.log("vaishnavi kasar");
},2000);

console.log(id);

let id2 = setInterval(()=>{
    console.log("vaishnavi pawar");
},4000);

console.log(id2);

clearInterval(id);
clearInterval(id2);

//__________________________________________________________________________________________________________________

//this with arrow function
const student1 = {
    name: "mansi",
    marks:93,
    prop: this,//global scope
    getName: function () {
        console.log(this);
        return this.name;
    },
    getMarks: () => { //wrong way to accsess this fun (arrow function is wrong way to declear)
        console.log(this); //parents scope =>window
        return this.marks;
    },
    getInfo1 : function() { //arrow function used kela pn set timeout sathi
        settimeout( ()=> {
            console.log("hello Vaishnavi Pawar")
        },2000);

    },
      getInfo2 : function() {
        settimeout( function (){
            console.log("hello Chetan Pawar")
        },3000);

    },

};

// Q2 🧠 Marathi Explanation:

// showRegular ही एक normal function आहे. ती student या object चा भाग आहे, त्यामुळे this.name म्हणजेच Vaishnavi.

// पण showArrow ही arrow function आहे. Arrow function मध्ये this object ला point करत नाही, तर बाहेरील scope मध्ये जे this असेल ते घेते.

// त्यामुळे this.name म्हणजे undefined येतो.

// Real-life मराठी उदाहरण:

// कल्पना कर, "Vaishnavi" नावाची एक विद्यार्थीनी आहे, जी स्वतःची माहिती सांगते.

// जर ती स्वतःच सांगत असेल (normal function), तर ती बरोबर "मी Vaishnavi आहे" असे सांगते.

// पण जर कोणीतरी दुसरं तिच्यावतीने सांगायचं (arrow function), तर त्यांना तिचं नाव कदाचित माहित नसेल — म्हणून ते काहीच सांगू शकत नाहीत (undefined)


const student2 = {
  name: "Vaishnavi",
  age: 21,

  showRegular: function () {
    console.log("Regular function:", this.name);
  },

  showArrow: () => {
    console.log("Arrow function:", this.name);

  },

   loveRahul: () => {
    console.log("print" , this.age);
  }
};

student2.showRegular(); // Output: Regular function: Vaishnavi
student2.showArrow();   // Output: Arrow function: undefined
student2.loveRahul(); // undefined

//practices Qs
//QS1
const square = (n)=> n*n;
    console.log(square(4));

//Qs2 write a function that print "hello world" 5 times at intervals of 2s
let int = setInterval(() => {
    console.log("hello World");  
},2000);

setTimeout (()=>{
    clearInterval(int);
    console.log("clear Interval ran");
},10000);

// ___________________________________________________________________________________________________________

//practies QS = QS1
const arrayAverage = (arr) => {
    let total = 0;
    for (let number of arr) {
        total += number;
    }
    return total /arr.length;
};

let arr = [1,2,3,4,5,6];
console.log(arrayAverage(arr));

//Qs2
let num =4;
const inEven = (num) => num % 2 == 0; 
console.log(num);

//Qs3
const obj = {
    msg : "hello nashikar",

    logMsg:function () {
        setTimeout( () => {
            console.log(this.msg);
        },1000);
   
    }
};
obj.logMsg();

//Qs4
let length = 4;
function callback() {
    console.log(this.length);
}

const object = {
    length : 5,
    method(callback) {
        callback();
    },
};

object.method(callback,1,2);



