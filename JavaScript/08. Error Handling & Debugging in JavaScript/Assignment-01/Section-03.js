// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Error Type: ReferenceError

// Problem: The variable 'discount' is not defined.

// Line Number: 9


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// We should read the full error message carefully because it helps us
// understand what went wrong and where the mistake happened.

// Three important pieces of information:
// 1. Error Type: Tells us what kind of error occurred.
// 2. Description: Tells us what caused the error.
// 3. Location: Tells us the file name and line number where the error occurred.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Program:

let age = 20;

try {
    console.log(userName);
} catch (error) {
    console.log(error);
}

// Complete Error Message:
// ReferenceError: userName is not defined

// Error Type: ReferenceError
// Description: The variable 'userName' is not defined.
// Location: Inside the try block at console.log(userName).


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Program:

try {
    let value = null;
    console.log(value.name);
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot read properties of null (reading 'name')

// Explanation:
// TypeError: The error occurs because we are trying to access
// a property of null.

// Cannot read properties of null:
// JavaScript cannot read properties from a null value.

// (reading 'name'):
// We are trying to access the 'name' property.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Wrong Version:

console.log(username);

// Error Message:
// ReferenceError: username is not defined


// Correct Version:

let username = "Rahul";

console.log(username);

// Output:
// Rahul