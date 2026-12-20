// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


let a = 10;
let b = 20;
let average = a + b / 2;
console.log(average);


// Output => 15


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


// - Syntax Error: Mistake in writing code syntax.
// - Runtime Error: Error that occurs while the program is running.
// - Logical Error: Program runs but produces an incorrect result.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


// SyntaxError => console.log("Hello"                   // SyntaxError: missing ) after argument list


// ReferenceError => console.log(username);             // ReferenceError: username is not defined





// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


// TypeError =>

let value = null;
console.log(value.name);                                // TypeError: Cannot read properties of null (reading 'name')



// RangeError =>

let num = 10;
console.log(num.toFixed(101));                          // RangeError: toFixed() digits argument must be between 0 and 100


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 




let arr = [10, 20, 30, 40];

for (let i = 1; i < arr.length; i++) {
    console.log(arr[i]);
}


