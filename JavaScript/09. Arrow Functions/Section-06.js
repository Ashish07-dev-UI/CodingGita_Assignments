// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// { name: 'Rahul', age: 20 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Wrong Code:

// const getStudent = () => {
//     name: "Rahul",
//     age: 20
// };

// Correct Code:

const getStudent = () => ({
    name: "Rahul",
    age: 20
});

console.log(getStudent());

// Output:
// { name: 'Rahul', age: 20 }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// We wrap an object in parentheses because JavaScript can mistake
// the curly braces for the function body instead of an object.

// Parentheses tell JavaScript that we want to return an object directly.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const createBook = () => ({
    title: "Atomic Habits",
    author: "James Clear"
});

console.log(createBook());

// Output:
// { title: 'Atomic Habits', author: 'James Clear' }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Normal Function:

// function getUser() {
//     return {
//         id: 101,
//         name: "Krishna"
//     };
// }


// Arrow Function with Implicit Return:

const getUser = () => ({
    id: 101,
    name: "Krishna"
});

console.log(getUser());

// Output:
// { id: 101, name: 'Krishna' }