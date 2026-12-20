// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function updateNumber(num) {
    num = 100;
}

var number = 50;

updateNumber(number);

console.log(number); // 50


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

function updateStudent(student) {
    student.marks = 95;
}

var student = {
    name: "Rahul",
    marks: 80
};

updateStudent(student);

console.log(student); // { name: "Rahul", marks: 95 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

function addLanguage(languages) {
    languages.push("JavaScript");
}

var programmingLanguages = ["Python", "Java"];

addLanguage(programmingLanguages);

console.log(programmingLanguages); // ["Python", "Java", "JavaScript"]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

function replaceStudent(student) {
    student = {
        name: "Aman",
        marks: 90
    };
}

var originalStudent = {
    name: "Rahul",
    marks: 80
};

replaceStudent(originalStudent);

console.log(originalStudent); // { name: "Rahul", marks: 80 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// 50

// Reason: The function receives a copy of the number value.
// Changing the parameter does not change the original variable.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Delhi

// Reason: The function receives a copy of the object's reference.
// Both references point to the same object, so its city gets updated.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// JavaScript always passes arguments by value.
// For objects, the copied value is a reference to the object.
// This is called Call by Sharing because both variables can access
// and modify the same object, but reassigning the parameter
// does not change the original variable's reference.