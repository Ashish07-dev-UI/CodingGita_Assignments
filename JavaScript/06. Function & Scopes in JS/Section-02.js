// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function displayCourse() {
    return "JavaScript Fundamentals";
}

console.log(displayCourse()); // JavaScript Fundamentals


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

function getStudentStatus() {
    return "Active Learner";
}

let status = getStudentStatus();

console.log(status); // Active Learner


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

displayMessage();

function displayMessage() {
    console.log("Hello JavaScript!");
}

// Output:
// Hello JavaScript!

// Explanation: Function declarations are hoisted in JavaScript.
// So, we can call them before their definition.