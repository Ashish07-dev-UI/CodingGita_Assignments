// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Output:

// Finally runs
// From try

// Explanation:
// The finally block executes before the function returns its value.
// The returned value is then printed by console.log().


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// finally is used to execute code whether an error occurs or not.

// It is mostly used for cleanup tasks.

// 1. If return is used inside try, finally executes before the function returns the value.

// 2. If an error is re-thrown inside catch, finally still executes.
// After that, the error continues to the outer code unless it is handled there.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function test() {
    try {
        return "Task completed";
    } finally {
        console.log("Cleanup done");
    }
}

console.log(test());

// Output:
// Cleanup done
// Task completed


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// try {
//     throw new Error("Something went wrong");

// } catch (error) {
//     console.log("Error caught:", error.message);
//     throw error;

// } finally {
//     console.log("Finally block executed");
// }

// Output:
// Error caught: Something went wrong
// Finally block executed



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05 >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

console.log("Task started");

try {
    throw new Error("Task failed");

} catch (error) {
    console.log("Error caught:", error.message);

} finally {
    console.log("Task finished");
}

// Output:
// Task started
// Error caught: Task failed
// Task finished