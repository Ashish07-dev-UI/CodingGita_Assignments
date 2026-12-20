// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

var student = {
    name: "Rahul",
    age: 21,
    course: "CSE"
};

console.log(Object.keys(student)); // ["name", "age", "course"]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

var employee = {
    name: "Aman",
    salary: 40000,
    department: "IT"
};

console.log(Object.values(employee)); // ["Aman", 40000, "IT"]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

var laptop = {
    brand: "ASUS",
    ram: "16GB",
    price: 75000
};

var entries = Object.entries(laptop);

for (var entry of entries) {
    console.log(entry); // ["brand", "ASUS"], ["ram", "16GB"], ["price", 75000]
}


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

var obj1 = {
    name: "Rahul",
    age: 22
};

var obj2 = {
    course: "JavaScript",
    city: "Ahmedabad"
};

var combined = Object.assign({}, obj1, obj2);

console.log(combined);
// { name: "Rahul", age: 22, course: "JavaScript", city: "Ahmedabad" }


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Tata Nexon

// Reason: car.info() calls the info method.
// The this keyword refers to the car object.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// true
// false

// Reason: The in operator checks whether a property exists
// inside an object.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07>>>>>>>>>>>>>>>>>>>>>>>>>>>

// The this keyword refers to the object that is calling the method.
// It helps us access the object's properties inside its method.

var car = {
    brand: "Tata",
    model: "Nexon",

    info: function() {
        console.log(this.brand + " " + this.model);
    }
};

car.info(); // Tata Nexon