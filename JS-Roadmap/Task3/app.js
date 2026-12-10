let number = 6;
if(number > 0){
    console.log("Number is positive");
} else if (number < 0){
    console.log("Number is negative");
} else {
    console.log("number is zero");
}

// switch

let day = 3;

switch(day) {
    case 1:
        console.log("Monday");
    break;
    case 2:
        console.log("Tuesday");
    break;
    default:
        console.log("Invalid day");
}

// Voting Check

let age = prompt("enter your age :");

if(age >= 18){
    console.log("Eligible to vote");
} else {
    console.log("Not eligible to vote");
}

// Number Check

let number1 = prompt("Enter the number");

if(number1 > 0){
    console.log("Positive");
} else if(number1 < 0){
    console.log("negative");
} else {
    console.log("zero");
}

// Grade Calculator

let marks =prompt("enter marks")
if( marks >= 80){
    console.log("A")
}else if(marks >= 60){
     console.log("B")
} else if (marks >=35){
    console.log("C")
} else{
    console.log("F")
}