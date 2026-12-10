// task1 - Create an array of 5 numbers and print all numbers
let num = [10,20,30,40,50];
for(let i = 0;i <num.length; i++){
    console.log(num[i]);
}

// Task 2 - Find the sum of all elements in an array.
let number = [10, 20, 30, 40, 50];
let sum = 0;

for (let i = 0; i < number.length; i++) {
  sum = sum + number[i];
}

console.log("Sum of array elements:", sum);


let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i =0; i<arr.length; i++){
   if(arr[i] % 2 === 0) {
    console.log(arr[i]);
}
}