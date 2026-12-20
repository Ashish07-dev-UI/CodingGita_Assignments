// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

// We can access object properties using dot notation
// and array elements using their index inside ${}.

// Example:
const student = { name: "Rahul", age: 20 };
const color = ["Red", "Blue", "Green"];

console.log(`Name: ${student.name}`);       // Name: Rahul
console.log(`Color: ${color[0]}`);         // Color: Red


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

let employee = {
    name: "Meera",
    department: "HR"
};

console.log(`Employee: ${employee.name}`);       // Employee: Meera
console.log(`Department: ${employee.department}`); // Department: HR


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

let colors = ["Red", "Blue", "Green"];

console.log(`First Color: ${colors[0]}`);                         // First Color: Red
console.log(`Last Color: ${colors[colors.length - 1]}`);         // Last Color: Green


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

const car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};

console.log(`My car is a ${car.brand} ${car.model}, manufactured in ${car.year}.`);
// My car is a Toyota Fortuner, manufactured in 2024.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

const cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];

console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`);
// My favourite cities are Delhi, Mumbai, Pune, Surat and Jaipur.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

const order = {
    customerName: "Rahul",
    product: "Keyboard",
    quantity: 2
};

const productPrice = 1500;

console.log(`Customer: ${order.customerName}
Product: ${order.product}
Quantity: ${order.quantity}
Total Price: Rs. ${productPrice * order.quantity}`);

// Customer: Rahul
// Product: Keyboard
// Quantity: 2
// Total Price: Rs. 3000


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

const students = [
    { name: "Rahul", branch: "CSE", marks: 85 },
    { name: "Ananya", branch: "IT", marks: 88 },
    { name: "Aman", branch: "ECE", marks: 90 }
];

console.log(`Student Name: ${students[1].name}
Branch: ${students[1].branch}
Marks: ${students[1].marks}`);

// Student Name: Ananya
// Branch: IT
// Marks: 88