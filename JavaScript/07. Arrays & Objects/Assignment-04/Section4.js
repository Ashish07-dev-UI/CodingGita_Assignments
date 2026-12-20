// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var arr1 = [10, 20, 30];
var arr2 = arr1;

arr2.push(40);
arr1[0] = 100;

console.log(arr1); // [100, 20, 30, 40]
console.log(arr2); // [100, 20, 30, 40]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Arrays behave like objects because they are reference types.
// When we assign one array variable to another,
// JavaScript copies the reference instead of creating a new array.
// Both variables point to the same array in memory.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var numbers = [5, 10, 15];
var numbers2 = numbers;

numbers2[0] = 50;
numbers2.push(20);

console.log(numbers); // [50, 10, 15, 20]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var fruits1 = ["Apple", "Banana", "Mango"];
var fruits2 = fruits1;

fruits1[1] = "Orange";
fruits2.push("Grapes");

console.log(fruits1); // ["Apple", "Orange", "Mango", "Grapes"]