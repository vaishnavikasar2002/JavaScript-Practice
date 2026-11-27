// function in js
//Qs1
function name (){
    console.log("name");
}
name();

//Qs2
function fullName (){
    console.log("vaishnavi");
    console.log("chetan");
}
fullName();

//Qs3
function print1to10() {
    for(let i=1;i<=10;i++){
        console.log(i);
    }   
}
print1to10();

//Q4
function isAdult() {
    let age = 18;
    if(age >= 18){
        console.log("adult");
    } else {
        console.log("not adult");
    }
}
isAdult();

// ------------------------------------------------------------------------------------------------------------------------------------------------------------

//Practices Qs
//Qs1
function peom() {
    console.log("Twinkle Twinkle ,Littel Start");
}
peom();

//Qs2 
function dice() {
 const num = Math.floor(Math.random()*6)+1; //between 1 to 6
 console.log(num);
}
dice();
dice();
dice();
dice();

// ------------------------------------------------------------------------------------------------------------------------------------------------------------

//function with arguments
function printName(name,subject){
    console.log(name,subject);
}
printName("chetan Pawar"); //subject define nhi kela tr undefine show hota 
printName("chetan Pawar", "math");

// ------------------------------------------------------------------------------------------------------------------------------------------------------------

//Practice Qs
//Qs1
function studentInfo(name,age,branch){
    console.log(`${name}'s age is ${age} and branch is ${branch}.`);
}
studentInfo("vaishnavi",22,"IT");
studentInfo("chetan",23,"CSE");

//Qs2
function sum(a,b){
    console.log(a+b);
}
sum(2,4);
sum(21,4);
sum(222,4);

//Qs3
function calAvg (a,b,c){
    let avg =(a+b+c)/3;
    console.log(avg);
}
calAvg(2,4,6);

//Qs4
function table(n){
    for(i=n;i<=n*10;i+=n){
    console.log(i);
    }
}
table(3);
table(10);

// ------------------------------------------------------------------------------------------------------------------------------------------------------------

//return
//Qs1
function sum(a,b){
    return a+b;
}
console.log(sum(1,2));

//Qs2
function isAdult(age){
    if(age >=18) {
        return "adult";
    }else{
        return "not adult";
    } 
}
console.log(isAdult(33));

//practices Qs
//Qs5 = create a fun that returns the sum of num from 1 t0 n
function getSum(n) {
    let sum = 0;

    for(let i=1;i<=n;i++) {
        sum += i; //sum=sum+i 
    }
    return sum;
}
console.log(getSum(3)); //output = 1+2+3=6
console.log(getSum(5)); //15

//Qs6 = create a fun that return the concatenation of all strings in an array.
let strr = ["hi","hello","by","!"];

function concat(str){
    let result = "";

    for(let i=0;i<strr.length;i++){
        result += strr[i]
    }
    return result;
} 
console.log(concat(strr));

//Scope
//function scope
function calSum(a,b) {
    let sum = a+b;
    console.log(sum);
}
calSum(1,2);

//block Scope
{
    let a = 25;
    console.log(a);
}

//lexical Scope
function outerFunc() {
    let x = 5;
    let y = 6;
    function innerFunc() {
        console.log(x);
        console.log(y);
    }
    innerFunc();
}

//QS7
let greet ="hello"; //global scope
                      
function changeGreet() {
    let greet="namste"; //function scope
    console.log(greet);

    function innerGreet(){
        console.log(greet);//lexical 
    }
    innerGreet();
}
console.log(greet);
changeGreet();

//function expression
let name1 = "vaishnavi";

let sum1 = function(a,b){
    return a+b;
}
// sum(2,3) //in console

//higher order functions
// takes one or multiple function as arguments
function multipleGreet (func, n){ // higher order funtion
    for(let i=1; i<=n; i++){
        func();
    }
}

let greet1 = function() {
    console.log("hello");
}

multipleGreet(greet1,20);

//returns a function 
function oddEvenTest(request){
    if(request=="odd"){
        return function(n){
            console.log(!(n%2 == 0)); 
        }
    } else if (request == "even") {
        return function(n) {
            console.log(n%2 == 0);
        }
    } else {
        console.log("wrong req");
    }
}
oddEvenTest("odd")(5);
oddEvenTest("even")(7);

//methods
const calculator = {
    add : function(a,b){
        return a+b;
        },
    sub : function(a,b){
        return a-b;
        
        }
        
};
console.log(calculator.add(2,5));
console.log(calculator.sub(2,5));

//practices Que
//qs1 = WriteaJavaScriptfunctionthatreturnsarrayelementslargerthananumber.
let arr1 = [8,9,10,1,2,3,4,5,6,7];
let num = 5;

function getElements(arr, num){
    for(let i =0; i < arr.length; i++){
        if (arr[i]> num) {
            console.log(arr[i]);
        }
    }
}

getElements(arr1,num);

// Qs2.WriteaJavaScriptfunctiontoextractuniquecharactersfromastring.Example:str=“abcdabcdefgggh”ans=“abcdefgh
let str="abcdabcdefgggh";

function getUnique(str) {
    let ans = "";
    for (let i =0; i<str.length; i++){
        let currChar = str[i];
        if (ans.indexOf(currChar)==-1){
            ans = ans + currChar;
        }
    }
    return ans;
}

console.log(getUnique(str));

//q3
let country = ["Australia","germany","united states of america"];

function longestName(country){
    let ansIdx = 0;
    for(let i=0;i<country.length;i++){
        let ansLen = country[ansIdx].length;
        let currLen = country[i].length;
        if(currLen>ansLen){
            ansIdx=i;      
          }
        }
        return country[ansIdx];
}

console.log(longestName(country));

//qs 4
let str5 = "vaishnavii";

function countVawels(str) {
    let count = 0;
    for (let i = 0; i<str5.length; i++){
        if(
            str.charAt(i) == "a" ||
            
            str.charAt(i) == "e" ||
            
            str.charAt(i) == "i" ||
            
            str.charAt(i) == "o" ||
            
            str.charAt(i) == "u" 
        ) {
            count++;
        }
    }

    return count;
}
console.log(countVawels(str5));

//Qs5 
let start = 100;
let end = 200;

function generateRandom(start,end){
    let diff = end - start;
    return Math.floor(Math.random()*diff)+start;
}
console.log(generateRandom(start, end));

