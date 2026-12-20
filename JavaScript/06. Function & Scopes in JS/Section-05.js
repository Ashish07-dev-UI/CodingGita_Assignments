// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function subtract(a, b) {
    return a - b;
}

console.log(subtract(50, 18));      // 32


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

const greetUser = function(name) {
    return "Welcome, " + name + "!";
};

console.log(greetUser("Aarav"));    // Welcome, Aarav!


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

function calculateArea(length, breadth) {
    return length * breadth;
}

console.log(calculateArea(12, 5)); // 60
console.log(calculateArea(8, 9));  // 72


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Parameters are variables written inside the function definition.
// Arguments are actual values passed when calling the function.

// Example:
function add(a, b) { // a and b are parameters
    return a + b;
}

console.log(add(10, 20));           // 30

// 10 and 20 are arguments.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Yes, a function can have parameters but be called without arguments.

// Example:
function greet(name) {
    console.log(name);
}

greet();                            // undefined