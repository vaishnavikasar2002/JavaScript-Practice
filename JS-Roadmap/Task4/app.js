// Task 1: Print Numbers
// Print numbers from 1 to 10 using a for loop.

for(let i = 1; i<=10; i++){
    console.log(i);
}

// Task 2: Even Numbers
// Print even numbers from 1 to 20 using a loop.

for(let i=1; i <= 20; i++){
    if(i % 2 == 0){
        console.log(i);
    }
}

// Task 3: Multiplication Table
// Take a number from user and print its table (1 to 10).

let num = 5; // Example number
for(let i =1; i <= 10; i++){
    console.log(num + "x" + i + "=" + (num*i));
}

