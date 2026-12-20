// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var original = {
    name: "Rahul",
    address: {
        city: "Delhi"
    }
};

var shallow = Object.assign({}, original);

shallow.address.city = "Mumbai";

console.log(original); // { name: "Rahul", address: { city: "Mumbai" } }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

var original2 = {
    name: "Aman",
    address: {
        city: "Pune"
    }
};

var deep = JSON.parse(JSON.stringify(original2));

deep.address.city = "Ahmedabad";

console.log(original2); // { name: "Aman", address: { city: "Pune" } }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student = {
    name: "Riya",
    subjects: ["Math", "Science"]
};

var copy = Object.assign({}, student);

copy.subjects.push("English");

console.log(student.subjects); // ["Math", "Science", "English"]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var person = {
    name: "Rahul",
    address: {
        city: "Delhi"
    }
};

var shallowCopy = Object.assign({}, person);
var deepCopy = JSON.parse(JSON.stringify(person));

shallowCopy.address.city = "Mumbai";
deepCopy.address.city = "Pune";

console.log(person);      // { name: "Rahul", address: { city: "Mumbai" } }
console.log(shallowCopy); // { name: "Rahul", address: { city: "Mumbai" } }
console.log(deepCopy);    // { name: "Rahul", address: { city: "Pune" } }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Ahmedabad

// Reason: The nested address object is shared in a shallow copy.
// So changing the city in the copy also changes the original.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Surat

// Reason: Deep copy creates a separate nested address object.
// So changing the copy does not affect the original.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Shallow copy creates a new top-level object, but nested objects
// and arrays are still shared between the original and the copy.

// Deep copy creates separate copies of nested objects and arrays too.

// We should prefer deep copy when we want to modify nested data
// without affecting the original object.