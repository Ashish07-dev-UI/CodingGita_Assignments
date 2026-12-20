// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student = {
    name: "Rahul",
    age: 21,
    city: "Ahmedabad"
};

var jsonData = JSON.stringify(student);

console.log(jsonData); // {"name":"Rahul","age":21,"city":"Ahmedabad"}


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

var convertedObject = JSON.parse(jsonData);

console.log(convertedObject.name); // Rahul


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var employee = {
    name: "Aman",
    salary: 40000
};

var jsonString = JSON.stringify(employee);
var employeeCopy = JSON.parse(jsonString);

employeeCopy.salary = 50000;

console.log(employee);     // { name: "Aman", salary: 40000 }
console.log(employeeCopy); // { name: "Aman", salary: 50000 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var manualJSON = '{"name":"Riya","marks":92}';

var studentData = JSON.parse(manualJSON);

console.log(studentData.marks); // 92


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// {"name":"Sneha","marks":91}

// Reason: JSON.stringify() converts a JavaScript object into a JSON string.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Ravi

// Reason: JSON.parse() converts a JSON string into a JavaScript object.
// We can then access its properties using dot notation.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// A JavaScript object is a data structure used in JavaScript programs.
// JSON is a text format used to store and exchange data.

// JSON cannot store functions because it supports data values
// like strings, numbers, booleans, arrays, objects, and null.
// Functions are not valid JSON values.