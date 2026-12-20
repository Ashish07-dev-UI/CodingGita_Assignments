// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function squareOfNumber(n) {
    return n * n;
}

console.log(squareOfNumber(9)); // 81


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

function isAdult(age) {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}

console.log(isAdult(17)); // false
console.log(isAdult(20)); // true


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}

console.log(getFullName("Rohit", "Sharma")); // Rohit Sharma


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

// If a function does not have a return statement,
// JavaScript returns undefined by default.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// return sends a value back from the function so we can store it,
// use it in calculations, or pass it to another function.
// console.log() only displays a value and does not return it.