// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:

// Total calculated
// Value is missing
// Calculation failed

// Explanation:
// console.log() displays a normal message.
// console.warn() displays a warning message.
// console.error() displays an error message.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// console.log():
// Used to print normal messages and check values while debugging.

// console.warn():
// Used to show warning messages when something needs attention.

// console.error():
// Used to show error messages when something goes wrong.

// debugger:
// It pauses the execution of the program when DevTools is open.
// We can check variable values and understand what is happening
// step by step.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

let a = 45;
let b = 55;
let c = 65;

console.log("First number:", a);
console.log("Second number:", b);
console.log("Third number:", c);

let total = a + b;
console.log("Total after adding first two numbers:", total);

total = total + c;
console.log("Final total:", total);

// Output:
// First number: 45
// Second number: 55
// Third number: 65
// Total after adding first two numbers: 100
// Final total: 165


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

let username = "";
let result = 0;

if (username === "") {
    console.warn("Warning: Username is missing.");
}

if (result === 0) {
    console.error("Error: Calculation failed.");
}

// Output:
// Warning: Username is missing.
// Error: Calculation failed.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function calculateTotal() {

    let a = 100;
    let b = 200;

    debugger;

    let total = a + b;

    console.log("Total:", total);
}

calculateTotal();

// Output:
// Total: 300


// Friendly remainder: Not written by own completely => 

// Steps to use debugger in Chrome DevTools:

// 1. Open the JavaScript file in the browser.
// 2. Press F12 to open Chrome DevTools.
// 3. Go to the Sources tab.
// 4. Run the program.
// 5. Execution will pause at the debugger statement.
// 6. Check the variables a and b in the Scope section.
// 7. Use Step Over to execute the code line by line.
// 8. Check the final value of total.