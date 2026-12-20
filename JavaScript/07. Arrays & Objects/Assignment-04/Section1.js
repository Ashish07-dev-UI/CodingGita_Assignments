// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var x = 50;
var y = x;

y = 100;

console.log(x); // 50
console.log(y); // 100


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Primitive values store the actual value directly.
// When one primitive variable is assigned to another,
// a separate copy of the value is created.

// Objects store references to their data in memory.
// When one object variable is assigned to another,
// the reference is copied, so both variables point to the same object.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var a = "Hello";
var b = a;

b = "World";

console.log(a); // Hello
console.log(b); // World


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var num1 = 25;
var num2 = num1;

num2 = 50;

console.log(num1); // 25
console.log(num2); // 50

// A value copy creates a separate copy of the original value.
// A reference copy makes two variables point to the same object.