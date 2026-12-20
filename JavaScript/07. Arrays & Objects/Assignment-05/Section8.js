// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student = {
    name: "Rahul",
    address: {
        city: "Ahmedabad",
        pincode: 380001
    }
};

console.log(student.address.city); // Ahmedabad


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

var students = [
    { name: "Riya", marks: 85 },
    { name: "Aman", marks: 90 },
    { name: "Karan", marks: 78 }
];

console.log(students[1].name); // Aman


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

students.push({ name: "Sneha", marks: 95 });

students[0].marks = 88;

console.log(students);


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var batch = {
    batchName: "JavaScript Beginners",
    students: [
        { name: "Rahul", marks: 85 },
        { name: "Aman", marks: 90 }
    ]
};

console.log(batch.students[0].name); // Rahul


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Pune
// Mumbai

// Reason: First, the city is Pune.
// After updating the city property, it becomes Mumbai.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Ananya

// Reason: push() adds a new student object at the end of the array.
// Index 2 refers to the newly added student.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// A nested object is an object inside another object.

// An array of objects stores multiple objects inside an array.
// It is useful for storing related data like students, products,
// and employees. We can easily loop through, access, and update them.