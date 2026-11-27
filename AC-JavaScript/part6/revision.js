function hello(){
    console.log("hello");
}

hello();//3time call kela so 3 time print run hoil
hello();
hello();

//self example
//Q1 print 2 num and return their multiplication
function num(a,b) {
    return a*b;
}

console.log(num(3,3)); 

// create a fun that checks if a num is possitive ,negative and zero
function checkNumber(number) {
    if(number > 0) {
        console.log("This number is positive");
    } else if (number < 0 ) {
        console.log("This number is negative");
    } else {
        console.log("This number is zero ");
    }
}

checkNumber(-8); 

 