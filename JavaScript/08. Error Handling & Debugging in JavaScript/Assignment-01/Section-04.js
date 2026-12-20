// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:

// Something went wrong
// Program continues

// Explanation:
// studentName is not defined, so an error occurs inside the try block.
// The remaining line inside try does not execute.
// The catch block handles the error and the program continues.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// try...catch is used to handle errors in JavaScript so that the
// program does not stop unexpectedly.

// When an error occurs inside the try block, the remaining code
// inside the try block is skipped and the catch block executes.

// After catch, the program continues running.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

try {
    console.log(username);
} catch (error) {
    console.log("Username is not defined");
}

// Output:
// Username is not defined


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

try {
    let value = null;
    value.toUpperCase();
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot read properties of null (reading 'toUpperCase')


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

try {
    let num = parseInt("Hello");

    if (isNaN(num)) {
        throw new Error("Invalid number");
    }

    console.log(num);

} catch (error) {
    console.log("Please enter a valid number");
}

console.log("Program continues");

// Output:
// Please enter a valid number
// Program continues