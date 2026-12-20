// // <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

// // A ternary operator inside ${} is used to check a condition
// // and insert a value based on whether the condition is true or false.

// // Example:
// const age = 20;

// console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`); // Entry: Allowed


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

let age = 17;

console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`); // Entry: Not Allowed


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

let temperature = 38;

let message = `Weather: ${
    temperature > 40 ? "Very Hot" :
    temperature >= 30 ? "Hot" : "Pleasant"
}`;

console.log(message); // Weather: Hot


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

const balance = 750;

console.log(`Balance Status: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`); // Balance Status: Sufficient Balance


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

const attendance = 80;

console.log(`Result: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`); // Result: Eligible for Exam


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

const number = -5;

console.log(`Number is ${number > 0 ? "Positive" : number < 0 ? "Negative" : "Zero"}`); // Number is Negative


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

const marks = 85;
const studentName = "Rahul";

console.log(`${studentName}'s Result: ${
    marks >= 90 ? "Excellent" :
    marks >= 75 ? "Very Good" :
    marks >= 50 ? "Pass" : "Fail"
}`); // Rahul's Result: Very Good