// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


console.log("Start");
console.log(studentName);
console.log("End");


// Output => 
    
//     Start
//     ReferenceError studentName not define


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


// 2. An error is a problem in a program that stops it from running correctly. Learning to find and fix errors helps programmers write reliable and error-free programs.



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


console.log("Application started");
console.log(score);
console.log("Application ended");

// Output =>
// Application started
// ReferenceError: score is not defined


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 


// let myName = "Ashish";
// console.log(mynName); // Wrong spelling


// Correct Version

let myName = "Ashish";
console.log(myName);


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> 

// Wrong loop :

let arr = [10, 20, 30, 40];

for (let i = 1; i < arr.length; i++) {
    console.log(arr[i]);
}


// Corrected loop :

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}