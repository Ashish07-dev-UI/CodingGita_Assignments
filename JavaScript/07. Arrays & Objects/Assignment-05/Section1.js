// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var score = 85;
var newScore = score;

newScore = 95;

console.log(score);    // 85
console.log(newScore); // 95


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student = {
    name: "Chetan",
    age: 21
};

var temp = student;

temp.name = "Rahul";

console.log(student); // { name: "Rahul", age: 21 }
console.log(temp);    // { name: "Rahul", age: 21 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var marks = [70, 80, 90];
var copyMarks = marks;

copyMarks.push(95);

console.log(marks);     // [70, 80, 90, 95]
console.log(copyMarks); // [70, 80, 90, 95]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var city = "Pune";
var newCity = city;

newCity = "Mumbai";

console.log(city);    // Pune
console.log(newCity); // Mumbai


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// 40
// 60

// Reason: Numbers are primitive values, so assigning one variable to another creates an independent copy of the value.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Sneha

// Reason: Both obj1 and obj2 refer to the same object.
// Changing the name through obj2 also affects obj1.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Value Datatype stores primitive values directly.
// When assigned to another variable, a separate copy is created.

// Example:
var a = 10;
var b = a;
b = 20;

console.log(a); // 10
console.log(b); // 20

// Reference Datatype stores a reference to an object in memory.
// When assigned to another variable, the reference is copied.

// Example:
var obj1 = { name: "Rahul" };
var obj2 = obj1;

obj2.name = "Aman";

console.log(obj1.name); // Aman
console.log(obj2.name); // Aman