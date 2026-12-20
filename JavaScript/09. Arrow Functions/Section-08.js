/////////////////////////////////////////////// for each()  \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\




// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// 10
// 20
// 30
// 40


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const numbers1 = [5, 10, 15];

numbers1.forEach(num => {
    console.log(num * 2);
});

// Output:
// 10
// 20
// 30

// Explanation: We need to add the arrow (=>) after the parameter.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// forEach() is used to execute a function for every element in an array.
// It does not return a new array. It returns undefined.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const fruits = ["Apple", "Banana", "Mango"];

fruits.forEach(fruit => {
    console.log(fruit);
});

// Output:
// Apple
// Banana
// Mango


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const nums = [2, 4, 6, 8];

nums.forEach(num => {
    console.log(num * num);
});

// Output:
// 4
// 16
// 36
// 64


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const students1 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

students1.forEach(student => {
    console.log(`${student.name} scored ${student.marks} marks`);
});

// Output:
// Jenil scored 85 marks
// Krishna scored 92 marks
// Arjun scored 78 marks
// Rahul scored 95 marks


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};

cart.items.forEach(item => {
    console.log(`${item.product}: ${item.price * item.quantity}`);
});

// Output:
// Laptop: 45000
// Mouse: 1600
// Keyboard: 1500




/////////////////////////////////////////////// map()  \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// [4, 9, 16, 25]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const num = [10, 20, 30];

const result = num.map(num => {
    return num + 5;
});

console.log(result);

// Output:
// [15, 25, 35]

// Explanation: We need to use return because we are using curly braces.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// map() creates and returns a new array after applying a function to every element.
// forEach() performs an operation on every element but does not return a new array.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const numbers2 = [5, 10, 15, 20];

const updatedNumbers = numbers2.map(num => num + 10);

console.log(updatedNumbers);

// Output:
// [15, 20, 25, 30]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const names = ["rahul", "krishna", "arjun"];

const upperNames = names.map(name => name.toUpperCase());

console.log(upperNames);

// Output:
// ["RAHUL", "KRISHNA", "ARJUN"]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const movieTitles = movies.map(movie => movie.title.toUpperCase());

console.log(movieTitles);

// Output:
// ["INCEPTION", "INTERSTELLAR", "THE DARK KNIGHT", "TENET"]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

const updatedStudents = students.map(student => ({
    name: student.name,
    updatedMarks: student.marks + 5
}));

console.log(updatedStudents);

// Output:
// [
//   { name: "Jenil", updatedMarks: 90 },
//   { name: "Krishna", updatedMarks: 97 },
//   { name: "Arjun", updatedMarks: 83 },
//   { name: "Rahul", updatedMarks: 100 }
// ]



/////////////////////////////////////////////// filter()  \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// [20, 25, 30]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const num2 = [5, 12, 18, 7, 25];

const result1 = num2.filter(num => {
    return num > 10;
});

console.log(result);

// Output:
// [12, 18, 25]

// Explanation: We need return because the callback uses curly braces.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// filter() checks each element using a condition.
// It returns a new array containing only the elements that pass the condition.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const numbers3 = [11, 14, 17, 20, 23, 26];

const evenNumbers = numbers3.filter(num => num % 2 === 0);

console.log(evenNumbers);

// Output:
// [14, 20, 26]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const marks = [75, 88, 92, 60, 85, 70];

const selectedMarks = marks.filter(mark => mark > 80);

console.log(selectedMarks);

// Output:
// [88, 92, 85]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const movie = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const selectedMovies = movies.filter(movie => movie.rating >= 8.5);

console.log(selectedMovies);

// Output:
// [
//   { title: "Inception", rating: 8.8 },
//   { title: "Interstellar", rating: 8.6 },
//   { title: "The Dark Knight", rating: 9 }
// ]


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const cart2 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

const expensiveItems = cart2.items.filter(item => {
    return item.price * item.quantity > 2000;
});

console.log(expensiveItems);

// Output:
// [
//   { product: "Laptop", price: 45000, quantity: 1 },
//   { product: "Headphones", price: 2500, quantity: 1 }
// ]



/////////////////////////////////////////////// reduce()  \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\




// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:
// Apple Banana Mango Apple Orange


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const numbers = [5, 10, 15, 20];

const total = numbers.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);

// Output:
// 50

// Explanation: We need return to send the updated sum to the next iteration.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// reduce() combines all array elements into a single accumulated result.
// It returns the final accumulated value, which can be a number, string, object, etc.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const str = "CodingGita";

const frequency = str.split("").reduce((acc, char) => {
    acc[char] = (acc[char] || 0) + 1;
    return acc;
}, {});

Object.entries(frequency).forEach(([char, count]) => {
    console.log(`${char} : ${count}`);
});

// Output:
// C : 1
// o : 1
// d : 1
// i : 2
// n : 1
// g : 1
// G : 1
// t : 1
// a : 1


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const num3 = [2, 3, 4, 5];

const product = num3.reduce((acc, num) => acc * num, 1);

console.log(product);

// Output:
// 120


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-06 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const cart3 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

const totalCost = cart3.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
}, 0);

console.log(totalCost);

// Output:
// 50600


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-07 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

const data = {
    movies: [
        { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
        { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
        { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
        { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
        { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
    ]
};

const groupedMovies = data.movies.reduce((acc, movie) => {
    const year = movie.yearOfRelease;

    if (!acc[year]) {
        acc[year] = [];
    }

    acc[year].push(movie.name);

    return acc;
}, {});

Object.keys(groupedMovies).sort().forEach(year => {
    console.log(`${year} : ${groupedMovies[year].join(", ")}`);
});

// Output:
// 2009 : 3 Idiots, Avatar
// 2010 : Inception
// 2014 : Interstellar
// 2016 : Dangal


