// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var s1 = {
    name: "Rahul",
    marks: 85
};

var s2 = Object.assign({}, s1);

s2.marks = 95;

console.log(s1); // { name: "Rahul", marks: 85 }
console.log(s2); // { name: "Rahul", marks: 95 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

var employee1 = {
    name: "Aman",
    salary: 40000
};

var employee2 = { ...employee1 };

employee2.name = "Rohan";

console.log(employee1); // { name: "Aman", salary: 40000 }
console.log(employee2); // { name: "Rohan", salary: 40000 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var arr1 = [10, 20, 30];

var arr2 = arr1.slice();

arr2.push(40);

console.log(arr1); // [10, 20, 30]
console.log(arr2); // [10, 20, 30, 40]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var numbers1 = [5, 10, 15];

var numbers2 = [...numbers1];

numbers2[0] = 100;

console.log(numbers1); // [5, 10, 15]
console.log(numbers2); // [100, 10, 15]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// 10
// 20

// Reason: Object.assign() creates a new object with copied properties.
// Changing obj2 does not affect obj1.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// [1, 2, 3]
// [1, 2, 3, 4]

// Reason: The spread operator creates a new array.
// Adding an element to b does not affect a.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Using assignment (=) copies only the reference,
// so both variables point to the same object.

// Object.assign() and the spread operator create a new object
// with copied properties, so top-level changes remain independent.
// However, nested objects are still shared in a shallow copy.