// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:

// Caught: Invalid input

// Explanation:
// The throw keyword creates an error or throws a value.
// The catch block catches it and prints the message.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// The throw keyword is used to create our own errors in JavaScript.

// We use it when we want to stop the normal execution of a program
// if a condition is not valid.

// For example:
// - When a user enters invalid marks.
// - When someone tries to divide by zero.
// - When the entered age is not valid.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

try {
    let marks = parseInt("ABC");

    if (isNaN(marks)) {
        throw new Error("Invalid marks");
    }

    console.log(marks);

} catch (error) {
    console.log(error.message);
}

// Output:
// Invalid marks


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function divide(a, b) {

    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 0));

} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot divide by zero


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function checkAge(age) {

    if (age < 0) {
        throw new Error("Age cannot be less than 0");
    }

    if (age > 120) {
        throw new Error("Age cannot be greater than 120");
    }

    return "Valid age";
}


// Checking age -5

try {
    console.log(checkAge(-5));

} catch (error) {
    console.log(error.message);
}


// Checking age 150

try {
    console.log(checkAge(150));

} catch (error) {
    console.log(error.message);
}

// Output:
// Age cannot be less than 0
// Age cannot be greater than 120