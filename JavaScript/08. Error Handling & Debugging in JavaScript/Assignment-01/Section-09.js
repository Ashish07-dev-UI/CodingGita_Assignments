// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// let userName = "Aarav";
// console.log(username);

// // Error:
// // ReferenceError: username is not defined

// // Explanation:
// // JavaScript is case-sensitive.
// // The variable is declared as userName but we are printing username.
// // Both names are different.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Common mistakes beginners make in JavaScript:

// 1. Spelling Mistakes:
// Using the wrong variable or function name causes a ReferenceError
// if that name has not been declared.

// 2. Missing Brackets:
// Forgetting brackets like (), {}, or [] can cause a SyntaxError.

// 3. Case-Sensitivity:
// JavaScript treats uppercase and lowercase letters differently.
// For example, userName and username are different.

// 4. Wrong Loop Conditions:
// Using an incorrect starting value or condition can skip elements
// or cause an array index error.

// 5. Using Undeclared Variables:
// Trying to access a variable that does not exist causes a ReferenceError.

// 6. Wrong Operators:
// Using the wrong operator can give an incorrect result.
// This is called a Logical Error.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Corrected Code:

let firstName = "Aarav";

console.log(firstName);

// Output:
// Aarav

// Explanation:
// The variable name was written as firstname instead of firstName.
// JavaScript is case-sensitive, so both names are different.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Wrong Version:

let scores = [70, 80, 90];

for (let i = 1; i <= scores.length; i++) {
    console.log(scores[i]);
}

// Wrong Output:
// 80
// 90
// undefined

// Correct Version:

let marks = [70, 80, 90];

for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}

// Correct Output:
// 70
// 80
// 90


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// // Broken Version:

// let userName = "Aarav";

// console.log(username;   // Spelling mistake and missing closing bracket


// Corrected Version:

let userName = "Aarav";

console.log(userName);

// Output:
// Aarav