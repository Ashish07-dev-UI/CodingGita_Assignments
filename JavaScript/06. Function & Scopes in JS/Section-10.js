// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function mainTask() {
    function helperTask() {
        return "Task completed successfully";
    }

    return helperTask();
}

console.log(mainTask()); // Task completed successfully


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

function calculateFinal(m1, m2) {
    function getTotal() {
        return m1 + m2;
    }

    return `Final marks = ${getTotal()}`;
}

console.log(calculateFinal(80, 90)); // Final marks = 170


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

function studentStatus(name, marks) {
    function getGrade() {
        if (marks >= 80) {
            return "A";
        } else if (marks >= 60) {
            return "B";
        } else {
            return "C";
        }
    }

    return `${name} got grade ${getGrade()}`;
}

console.log(studentStatus("Rahul", 85)); // Rahul got grade A


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Nested functions help keep helper logic private and organized
// inside the function that needs it.
// They are useful when a helper function is only needed by one function.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// An inner function can access variables from its outer function.
// But an outer function cannot directly access variables declared
// inside its inner function.