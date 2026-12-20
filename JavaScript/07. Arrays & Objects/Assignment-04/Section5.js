// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var s1 = { name: "Harsh", marks: 88 };
var s2 = {};

s2.name = s1.name;
s2.marks = s1.marks;

s2.marks = 95;

console.log(s1.marks); // 88
console.log(s2.marks); // 95


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

// A reference copy makes two variables point to the same object.
// A manual independent copy creates a completely separate object.
// Since both objects are separate, changing one does not affect the other.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var original = { name: "Riya", marks: 92 };

// Reference copy
var referenceCopy = original;

referenceCopy.marks = 95;

console.log(original.marks); // 95

// Manual independent copy
var manualCopy = {};
manualCopy.name = original.name;
manualCopy.marks = original.marks;

manualCopy.marks = 100;

console.log(original.marks); // 95
console.log(manualCopy.marks); // 100


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

function copyStudent(student) {
    var newStudent = {};

    newStudent.name = student.name;
    newStudent.marks = student.marks;

    return newStudent;
}

var student1 = { name: "Rahul", marks: 85 };

var student2 = copyStudent(student1);

student2.marks = 95;

console.log(student1); // { name: "Rahul", marks: 85 }
console.log(student2); // { name: "Rahul", marks: 95 }