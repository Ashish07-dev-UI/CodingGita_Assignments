// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function showCity() {
    let city = "Ahmedabad";
    console.log(city); // Ahmedabad
}

showCity();

// console.log(city); // ReferenceError: city is not defined


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

let trainer = "CodingGita Mentor";

function displayTrainer() {
    console.log(trainer); // CodingGita Mentor
}

displayTrainer();
console.log(trainer); // CodingGita Mentor


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

function demoScope() {
    let value = 50;
    console.log(value); // 50
}

demoScope();

console.log(value); // ReferenceError: value is not defined


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

// JavaScript uses local scope to keep variables inside their function.
// This prevents accidental changes from other parts of the program
// and helps avoid naming conflicts.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// If a global and local variable have the same name,
// the function uses the local variable inside its scope.
// The local variable takes priority over the global variable.