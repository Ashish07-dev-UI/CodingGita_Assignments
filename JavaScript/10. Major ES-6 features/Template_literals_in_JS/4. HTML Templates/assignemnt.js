// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

// HTML templates are HTML code stored inside JavaScript strings.
// Template literals make it easier to insert variables and create
// dynamic HTML content using ${}.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:

// <div>
//     <h2>Smartphone</h2>
//     <p>Price: Rs. 25000</p>
// </div>


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

let course = "Full Stack Development";
let duration = "6 Months";

let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;

console.log(card);

// Explanation: We need backticks instead of double quotes
// to create a multiline template literal and use interpolation.


// // <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

// const bookName = "Atomic Habits";
// const author = "James Clear";
// const price = 499;

// const bookCard = `
// <div>
//     <h2>${bookName}</h2>
//     <p>Author: ${author}</p>
//     <p>Price: Rs. ${price}</p>
// </div>
// `;

// console.log(bookCard);


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

const dishName = "Paneer Butter Masala";
const category = "Main Course";
const dishPrice = 250;

const menuItem = `
<div>
    <h2>${dishName}</h2>
    <p>Category: ${category}</p>
    <p>Price: Rs. ${dishPrice}</p>
</div>
`;

console.log(menuItem);


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

const employeeName = "Rahul";
const designation = "Software Developer";
const department = "IT";
const experience = 3;

const employeeProfile = `
<div>
    <h2>${employeeName}</h2>
    <p>Designation: ${designation}</p>
    <p>Department: <span>${department}</span></p>
    <p>Experience: <span>${experience} years</span></p>
</div>
`;

console.log(employeeProfile);


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

const productName = "Headphones";
const price = 2000;
const discount = 10;
const stockStatus = "In Stock";

const productCard = `
<div>
    <h2>${productName}</h2>
    <p>Original Price: Rs. ${price}</p>
    <p>Discount: ${discount}%</p>
    <p>Discounted Price: Rs. ${price - (price * discount / 100)}</p>
    <p>Stock Status: ${stockStatus}</p>
</div>
`;

console.log(productCard);