//topic - array methods
//1:forEach QS 1
let arr = [1,2,3,4,5] ;
let print = function(el) {
    console.log(el);
};
arr.forEach(print);

//or forEach QS 2
let arr7 = [1,2,3,4,5] ;
arr7.forEach(function(el) {
    console.log(el);
});

//using arrow function - forEach QS 3
let arr61 = [1,2,3,4,5] ;
arr61.forEach((el) => {
    console.log(el);
});

//forEach QS 4 - objects
let arr4 =[
    {
    name:"vaishnavi",
    color:"white",
    },

    {
    name:"omkar",
    color:"black",
    },

    {
    name:"chetan",
    color:"green",
    }];

    arr4.forEach((student)=>{
        console.log(student.color);
    });

//______________________________________________________________________________________________________________________________________________________________________________________

//topic =  map Q1 
let num = [1,2,3,4];

let double = num.map((el)=>{
    return el*el;
}); 
console.log(double); 

// Q2 = map 
let arr2 =[
    {
    name:"vaishnavi",
    marks:94,
    },

    {
    name:"omkar",
     marks:66,
    },

    {
    name:"chetan",
    marks:33,
    },];

let gpa = arr2.map((el)=>{
        return el.marks/10; //in console gpa
    });
console.log(gpa);

// _______________________________________________________________________________________________________________________________

//topic = Q1 = filter
let num1 = [2,3,45,77,7,5,33,22,1];

let ans=num1.filter ((el)=>{
    // return! (el % 2 == 0) ; //odd = flase , even = true
    return (el<50); //print num less than 50
});
console.log(ans);

//_____________________________________________________________________________________________________________

//Topic = Q1 = every 
let arr1 =[12,2,34,52,62,72,33];
let cond = arr1.every((el)=>{
    return el % 2 != 0;
});
console.log("vaishnavi");
console.log(cond);


// Q2 = every
let xyz = [2,4,6,8];
let y = xyz.every((el) =>{
    return el % 2 == 0;
});
console.log(y);

// ____________________________________________________________________________________________________________________________

// topic - some
let arr6 = [1,2,3,4,6,8];
let count = arr6.some((el) =>{
    return el % 2 == 0;
});
console.log(count);

// ---------------------------------------------------------------------------------------------------------

// topic - reduce
let num2 = [1,2,3,4];
let finalVal = num2.reduce((acc,el)=>{
    console.log(acc);
    return acc + el;
    });
console.log("Final value : "  + finalVal);

// Q2 //Maximum array
// let arr3 =[1,4,2,5,6,7,2,9,2];
// let max = -1;
// for(let i=0;i<arr3.length;i++){
//     if(max<arr3[i]){
//         max=arr3[i];
//     }
// } 
// console.log(max); 

// maximum array using reduce method
let numbers = [2,3,4,5,6,7,8,1,33];

let result = numbers.reduce ( ( max,el) => {
    if(max < el) {
        return el;
    } else {
        return max;
    }
});
console.log("max value :" + result);

//_______________________________________________________________________________________________________________

//practies QS
//Qs1
let arr5 = [1,3,5,6,46];

let ans1 = arr5.every((el) =>{
    el%10 == 0;
});
console.log(ans1);

//Qs2
let nums = [10,20,30,40,50];
let min = nums.reduce((min,el)=>{
    if(min<el){
        return min;
    }else {
        return el;
    }
});
console.log("min funtion: " + min); 

//_________________________________________________________________________________________________________________________________________ 

//default parameters

function summ(a, b = 3) {
    return a + b;
}
console.log(summ(6)); 

//______________________________________________________________________________________________________________________________________________________________________________________

//spread
let num4 = [1,2,3,4,544,33,2,2,23,13231];
Math.min(...num4);//in console
Math.max(...num4);
console.log("apnnaclg");
console.log(..."apnaclg");

//spread with array literals  
//QS1
let num5 =[1,2,8,9,3,4,5];
let newNum5 =[...num5];
console.log(newNum5);
console.log(newNum5.push(6));//lenght no return karto

//Qs2
let chars = [..."mauuu"];
console.log(chars);

//Qs3
let odd =[1,3,5,7,9];
let even =[2,4,6,8,10];
console.log(...even, ...odd);

//Qs4
let char = [..."hello"];

//spread with object literals
const data = {
    email:"vaishnavi kasar",
    password:"abcd",
};
const dataCopy={...data,id:123, country:"india"};
console.log(dataCopy);

// object la jas spread karto ts aapn array and string la spread karu shakto
let obj = [3,7,1,5,9];// array madhe fkt value aste
let sampleObj = {...obj}; //obj madhe key n val aste mg => 0 index la 3 so on.....
console.log(sampleObj);


// String
let obj2 = {..."hello"}; //0 index la h ...so on
console.log(obj2);

//_____________________________________________________________________________________________________________________________________________________________________________________________________________________

//rest
//Qs1
function sum(...args) {
    //arguments
    for(let i=0; i<args.length;i++ ){
        console.log("you gave us : " , args[i]);
    }
} //in console => sum(2,4)--have tevde arguments pass karu shakto

//Qs2 
function sum1(...args) {
    return args.reduce( (sum1 , el) =>sum1 + el);
}//in console => sum1(2,4,5,9) op = 20

//Qs3
function min1(...args) {
    return args.reduce( (min1,el) => {
        if(min1 > el) {
            return el;
        }else {
            return min1;
        }
    });//in console => min(2,1,-2,0,94)
}

//_________________________________________________________________________________________________________________________________________________________________________________________________________________________

//destructuring 
// Q1
let namess = ["vaishnavi" ,"chetan ", "mauu"];
// let winneer = names[0];
// let runnerup = name[1];
// let secondRunnerup = name[2]; //hya 3 la aapn chhoto karu shakto mhanje destructuring

// OR
let [winneer,runnerup,secondRunnerup]=namess; //in console => winner type kela tr vaishnavi yeila

// Q2
let names =["vaishnavi" ,"chetan ", "mauu", "rahul", "abc", "pqr", "akshada"];
let [winner,runnerrup,...others]=names; //destructuring + rest (khup names asle tr other print karne) //console = others (mauu pasun pudhe)

//______________________________________________________________________________________________________________________________________________________________________

//destructuring obj 
const student = {
    name:"vaishnavi",
    age :11,
    class:10,
    subject:"IT",
    username:"vaish@1234",
    password:"abcd",
    city:'pune',
};

// let {username,password} = student; //incosole => username
let{username:user, password:sce,city="mumbai"}=student;  //incosole => user - run hoil jr username kela tr err yeila

// _________________________________________________________________________________________________________________________________________

//Practies QS
//Qs1
let num3 =[2,33,45,64,78,25,34,99,0];
let squ = num3.map((el)=>{
    return el*el;
});

//QS2
let num6 =[2,33,45,64,78,25,34,99,0];
let add= num6.map((num6)=>{
    return num6+5;
});

//QS3
let newArr =["vaishnavi ramdas kasar"];
let str = newArr.map((newArr)=>newArr.toUpperCase());

//Qs4 nahi kalal(copy)
const doubleAndReturnArgs =(arr,...args)=>[
    ...arr, ...args.map((v)=>v*2),
];
doubleAndReturnArgs([1,2,3],4,4);
doubleAndReturnArgs([2],10,4);

//Qs5 nahi kalal(copy)
const mergeObjects = (obj1,obj2) =>({...obj1,...obj2});
mergeObjects({a:1,b:2},{c:3,d:4});

