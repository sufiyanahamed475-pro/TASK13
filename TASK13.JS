// Function to calculate grade based on marks
function getGrade(marks) {
    if (marks >= 90) {
        return "A+";
    } else if (marks >= 75) {
        return "A";
    } else if (marks >= 60) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}

// Array of student marks
const studentMarks = [95, 82, 67, 45, 73];

// Loop through each student
for (let i = 0; i < studentMarks.length; i++) {
    let marks = studentMarks[i];
    let grade = getGrade(marks);

    console.log(`Student ${i + 1}: Marks = ${marks}, Grade = ${grade}`);
}