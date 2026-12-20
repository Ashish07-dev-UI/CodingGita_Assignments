// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// 56


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Wrong Code:

// const divide = (a, b) => {
//     a / b;
// };

// Correct Code:

const divide = (a, b) => {
    return a / b;
};

console.log(divide(20, 5));

// Output:
// 4


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// The return keyword is used to send a value back from a function.

// We can store that returned value in a variable or use it directly.

// If we forget to write return inside curly braces,
// the function will return undefined.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const square = (num) => {
    return num * num;
};

console.log(square(6));

// Output:
// 36


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const checkMarks = (marks) => {
    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
};

console.log(checkMarks(75));
console.log(checkMarks(30));

// Output:
// Pass
// Fail