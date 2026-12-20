// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student1 = { name: "Arvind", age: 18 };
var student2 = student1;

student2.name = "Chetan";

console.log(student1.name); // Chetan
console.log(student2.name); // Chetan


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

// When we assign one object variable to another,
// JavaScript copies the reference, not the actual object.
// Both variables point to the same object in memory.
// Therefore, changes made through either variable affect the same object.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var profile = { name: "Vikram", age: 19, course: "CSE" };

var profile2 = profile;
var profile3 = profile;

profile3.course = "IT";

console.log(profile); // { name: "Vikram", age: 19, course: "IT" }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var employee1 = {
    name: "Rahul",
    age: 22,
    department: "IT"
};

var employee2 = employee1;
var employee3 = employee1;

employee2.age = 25;
employee3.department = "Development";

console.log(employee1);
// { name: "Rahul", age: 25, department: "Development" }