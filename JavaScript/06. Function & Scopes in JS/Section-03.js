// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

const showMotto = function() {
    return "Code. Learn. Grow.";
};

console.log(showMotto()); // Code. Learn. Grow.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

const getSemester = function() {
    return 3;
};

console.log(getSemester()); // 3


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Calling a function expression before its definition:

showMessage();

const showMessage = function() {
    console.log("Hello JavaScript!");
};

// Output:
// ReferenceError: Cannot access 'showMessage' before initialization.

// Explanation: Function expressions are not hoisted like function declarations.
// The variable cannot be accessed before its initialization.