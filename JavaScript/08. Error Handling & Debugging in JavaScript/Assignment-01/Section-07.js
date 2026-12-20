// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:

// ReferenceError
// x is not defined

// Explanation:
// x is not declared, so JavaScript throws a ReferenceError.
// The catch block catches the error and prints its name and message.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// The Error object gives us information about an error that occurs
// in a JavaScript program.

// Main properties:

// 1. name:
// Tells us the type of error.

// 2. message:
// Tells us the reason or description of the error.

// 3. stack:
// Shows the error location and the sequence of function calls
// that led to the error.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

try {
    let value = null;
    value.toUpperCase();

} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: TypeError
// Error Message: Cannot read properties of null (reading 'toUpperCase')


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

try {
    let num = 10;
    console.log(num.toFixed(200));

} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: RangeError
// Error Message: toFixed() digits argument must be between 0 and 100


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// ReferenceError:

try {
    console.log(username);

} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: ReferenceError
// Error Message: username is not defined


// TypeError:

try {
    let user = null;
    console.log(user.name);

} catch (error) {
    console.log("Error Name:", error.name);
    console.log("Error Message:", error.message);
}

// Output:
// Error Name: TypeError
// Error Message: Cannot read properties of null (reading 'name')