// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

// A multiline string is a string that contains multiple lines.
// Template literals allow us to create multiline strings using backticks (`)
// without using \n.

// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

let message = `
JavaScript
Python
Java
`;

console.log(message);

// Output:
// JavaScript
// Python
// Java


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

let details = `Name: Riya
Age: 20
Course: B.Tech`;

console.log(details);

// Output:
// Name: Riya
// Age: 20
// Course: B.Tech


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

let employeeName = "Karan";
let department = "Development";
let salary = 30000;

let employeeDetails = `Employee Details
Name: ${employeeName}
Department: ${department}
Salary: ${salary}`;

console.log(employeeDetails);

// Output:
// Employee Details
// Name: Karan
// Department: Development
// Salary: 30000


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

let menu = `Restaurant Menu
Pizza: Rs. 250
Burger: Rs. 120
Pasta: Rs. 180
Sandwich: Rs. 100`;

console.log(menu);

// Output:
// Restaurant Menu
// Pizza: Rs. 250
// Burger: Rs. 120
// Pasta: Rs. 180
// Sandwich: Rs. 100


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

let notice = `IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.`;

console.log(notice);

// Output:
// IMPORTANT NOTICE
// ----------------
// Examination starts from 15 January.
// Students must carry their ID cards.
// Report 30 minutes before the exam.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

let customerName = "Rahul";
let productName = "Keyboard";
let quantity = 2;
let price = 1500;
let totalAmount = quantity * price;

let invoice = `INVOICE
Customer Name: ${customerName}
Product: ${productName}
Quantity: ${quantity}
Price: Rs. ${price}
Total Amount: Rs. ${totalAmount}`;

console.log(invoice);

// Output:
// INVOICE
// Customer Name: Rahul
// Product: Keyboard
// Quantity: 2
// Price: Rs. 1500
// Total Amount: Rs. 3000