// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Hello Students!


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Wrong Code:

// function welcome = () => {
//     console.log("Welcome to JavaScript");
// }

// Correct Code:

const welcome = () => {
    console.log("Welcome to JavaScript");
};

welcome();

// Output:
// Welcome to JavaScript


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// An arrow function is a shorter way of writing a function in JavaScript.

// Difference:
// 1. Normal functions use the 'function' keyword.
// 2. Arrow functions use the '=>' symbol.
// 3. Arrow functions have a shorter syntax.


// Normal Function:

function greet() {
    console.log("Hello");
}


// Arrow Function:

const greetUser = () => {
    console.log("Hello");
};


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const sayHello = () => {
    console.log("Hello Students!");
};

sayHello();

// Output:
// Hello Students!


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Normal Function:

function introduce() {
    console.log("I am learning arrow functions");
}


// Converted into Arrow Function:

const introduce = () => {
    console.log("I am learning arrow functions");
};

introduce();

// Output:
// I am learning arrow functions