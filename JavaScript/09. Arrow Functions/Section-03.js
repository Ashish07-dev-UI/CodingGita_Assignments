// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// 36


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Wrong Code:

// const greet = name {
//     console.log("Hello " + name);
// };

// Correct Code:

const greet = (name) => {
    console.log("Hello " + name);
};

greet("Rahul");

// Output:
// Hello Rahul


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Parentheses around parameters are optional when an arrow function
// has only one parameter.

// Example:

const square = num => {
    console.log(num * num);
};

// Parentheses are compulsory when:
// 1. There are no parameters.
// 2. There are two or more parameters.

// Examples:

const greetUser = () => {
    console.log("Hello");
};

const add = (a, b) => {
    console.log(a + b);
};


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const message = () => {
    console.log("Learning JavaScript is fun!");
};

message();

// Output:
// Learning JavaScript is fun!


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// 1. Arrow function with no parameters:

const welcome = () => {
    console.log("Welcome!");
};

welcome();


// 2. Arrow function with one parameter:

const cube = num => {
    console.log(num * num * num);
};

cube(3);


// 3. Arrow function with two parameters:

const product = (a, b) => {
    console.log(a * b);
};

product(5, 4);

// Output:
// Welcome!
// 27
// 20