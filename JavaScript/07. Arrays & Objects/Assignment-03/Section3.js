// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-1 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const student = {
    name: "Mukesh",
    age: 23,
    course: "B.Tech",
    isStudent: true
};


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-2 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const oldObject = new Object();
oldObject.name = "Rahul";
oldObject.name = 19;
oldObject.name = 85;


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-4 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// let employee = {
//     name: "Ramesh",
//     age: 34,
//     isAlive: true
// }

function employee(name, age, isAlive) {
    this.name = name;
    this.age = age;
    this.isAlive = isAlive;
}

const employee1= new employee("Priya", 26, true);
const employee2= new employee("Mukesh", 31, true);

console.log(employee1);
console.log(employee2);


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-3 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function car(name, color, isWorthIt) {
    this.name = name;
    this.color = color;
    this.isWorthIt = isWorthIt;
}

const car1 = new car("Bugatti", "Blue", "HELL YEAH!!!");
const car2 = new car("Fortuner", "Black", "YES!!!");

console.log(car1);
console.log(car2);



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-5 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function students(name, age, isStudent, marks){
    this.name = name;
    this.age = age;
    this.isStudent = isStudent;
    this.marks = marks;
}

const student1 = new students("Mukesh", 18, true, 87);
const student2 = new students("Priya", 17, true, 89);

console.log(student1);
console.log(student2);