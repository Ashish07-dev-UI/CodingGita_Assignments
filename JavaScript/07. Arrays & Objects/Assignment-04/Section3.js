// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;

s2.marks = 90;
s1.name = "Arvind Patel";

console.log(s1); // { name: "Arvind Patel", marks: 90 }
console.log(s2); // { name: "Arvind Patel", marks: 90 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Both variables point to the same object in memory.
// So, changing a property through one variable also changes
// the value accessed through the other variable.
// Only one actual object exists in memory.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student = { name: "Chirag", marks: 85 };
var display = student;

display.name = "Chirag Patel";
student.marks = 95;

console.log(student); // { name: "Chirag Patel", marks: 95 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var person1 = {
    name: "Aman",
    age: 20
};

var person2 = person1;

person2.age = 25;

person2 = {
    name: "Rohan",
    age: 22
};

console.log(person1); // { name: "Aman", age: 25 }
console.log(person2); // { name: "Rohan", age: 22 }

// The age change affected the original object because both variables
// initially referred to the same object.
// After reassignment, person2 points to a new object.