// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-01>>>>>>>>>>>>>>>>>>>>>>>>>>>

function generateMessage(name, score) {
    let result = score >= 40 ? "Pass" : "Fail";
    return `${name} has scored ${score} and the result is ${result}`;
}

console.log(generateMessage("Aarav", 65)); // Aarav has scored 65 and the result is Pass


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-02>>>>>>>>>>>>>>>>>>>>>>>>>>>

function billCalculator(item1, item2, item3) {
    let total = item1 + item2 + item3;
    let discount = total >= 1000 ? "Discount Applied" : "No Discount";

    return `Total: Rs. ${total} - ${discount}`;
}

console.log(billCalculator(500, 300, 400)); // Total: Rs. 1200 - Discount Applied
console.log(billCalculator(200, 300, 100)); // Total: Rs. 600 - No Discount


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-03>>>>>>>>>>>>>>>>>>>>>>>>>>>

function performanceReport(student, m1, m2, m3) {
    let total = m1 + m2 + m3;
    let average = total / 3;
    let remark = average >= 80 ? "Excellent" : "Keep Improving";

    return `Student: ${student}
Total: ${total}
Average: ${average}
Remark: ${remark}`;
}

console.log(performanceReport("Aarav", 85, 90, 80));
// Student: Aarav
// Total: 255
// Average: 85
// Remark: Excellent


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-04>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Grouping related tasks inside one function makes code easier to reuse,
// test, and maintain. It also keeps the code organized.


// <<<<<<<<<<<<<<<<<<<<<<<<<<<<< Question-05>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Parameters make functions flexible, return sends results back,
// and conditions help the function make decisions.
// Together, they improve code readability and reusability.