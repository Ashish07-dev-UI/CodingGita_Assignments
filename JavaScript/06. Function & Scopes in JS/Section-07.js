// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function getTotal(m1, m2, m3) {
    return m1 + m2 + m3;
}

console.log(getTotal(80, 75, 90)); // 245
console.log(getTotal(65, 70, 85)); // 220
console.log(getTotal(90, 88, 95)); // 273
console.log(getTotal(72, 80, 68)); // 220


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

function calculateSimpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
}

console.log(calculateSimpleInterest(10000, 5, 2)); // 1000
console.log(calculateSimpleInterest(20000, 6, 3)); // 3600


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Without using a function:

let student1 = (80 + 70 + 90) / 3;
let student2 = (60 + 85 + 75) / 3;

console.log(student1); // 80
console.log(student2); // 73.33333333333333

// Using a function:

function findAverage(a, b, c) {
    return (a + b + c) / 3;
}

console.log(findAverage(80, 70, 90)); // 80
console.log(findAverage(60, 85, 75)); // 73.33333333333333


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Functions reduce code repetition by allowing us to write logic once
// and reuse it whenever needed.

// Example: An online shopping website can use one function
// to calculate the total price for different customer orders.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// 1. Reusability: We can use the same function multiple times.
// 2. Readability: Functions make code easier to understand.
// 3. Debugging: We can find and fix errors more easily.