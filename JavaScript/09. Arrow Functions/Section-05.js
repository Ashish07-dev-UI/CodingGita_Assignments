// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// 24


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Wrong Code:

// const add = (a, b) => return a + b;
// console.log(add(10, 15));

// Correct Code:

const add = (a, b) => a + b;

console.log(add(10, 15));

// Output:
// 25


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Implicit return means returning a value without writing the return keyword.

// It is used when the function contains only one expression.

// Difference:

// 1. Implicit Return:
// No curly braces or return keyword are needed.

// 2. Normal Return:
// Curly braces and the return keyword are required.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Original Code:

// const square = (num) => {
//     return num * num;
// };

// Implicit Return:

const square = num => num * num;

console.log(square(5));

// Output:
// 25


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const average = (a, b) => (a + b) / 2;

console.log(average(20, 40));

// Output:
// 30