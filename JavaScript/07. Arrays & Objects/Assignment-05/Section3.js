// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var user = {
    name: "Meera"
};

user.name = "Ananya";

console.log(user); // { name: "Ananya" }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

var colors = ["Red", "Blue"];

colors.push("Green");

console.log(colors); // ["Red", "Blue", "Green"]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student = {
    name: "Rahul",
    marks: 85
};

Object.freeze(student);

student.marks = 95;
student.city = "Ahmedabad";

console.log(student); // { name: "Rahul", marks: 85 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var numbers = [10, 20, 30];

Object.freeze(numbers);

// numbers.push(40); // TypeError in strict mode
// numbers[0] = 100; // Change is ignored in non-strict mode

console.log(numbers); // [10, 20, 30]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Hello

// Reason: Strings are immutable in JavaScript.
// We cannot directly change an individual character of a string.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// { title: "JS" }

// Reason: Object.freeze() prevents adding, deleting,
// or changing properties of the frozen object.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Mutable data can be changed after creation.
// Immutable data cannot be changed after creation.

// We can make an object immutable using Object.freeze().
// It prevents adding, deleting, or changing its properties.