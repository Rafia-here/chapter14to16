// qno1 
let Students = [];
// Qno2
let Student = new Array();
// Qno3
let Student = ["ali", "sara", "ahmed"];
// Qno 4
let numbers = [10, 20, 30, 40, 50];
// Qno5
let flags = [true, false, true, false];
// Qno6 
let mixedArray = ["ali", 25, true, "karachi"];
// Qno7
let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M.PHIL", "PHD"];

document.write("Qualifications:<br>");

for (let i = 0; i < qualifications.length; i++) {
    document.write((i + 1) + ") " + qualifications[i] + "<br>");
}
// Qno8
// Array of student names
let student = ["Michael", "John", "Tony"];

// Array of their scores
let scores = [320, 230, 480];

// Total marks
let totalMarks = 500;

// Loop to display score and percentage
for (let i = 0; i < students.length; i++) {
    let percentage = (scores[i] / totalMarks) * 100;

    console.log("Score of " + students[i] + " is " + scores[i] +
        ". Percentage: " + percentage + "%");
}
// Qno9 part 1
// Step 1: Initialize array
let colors = ["Red", "Blue", "Green", "Yellow"];

// Step 2: Show original array
document.getElementById("output").innerHTML =
    "Original Colors: " + colors.join(", ");

// Step 3: Ask user for a color
let newColor = prompt("Enter a color to add at the beginning:");

// Step 4: Add color at beginning
colors.unshift(newColor);

// Step 5: Show updated array
document.getElementById("output").innerHTML +=
    "<br>Updated Colors: " + colors.join(", ");
    // part 2
    // Step 1: Initialize array with colors
let color = ["Red", "Green", "Blue"];

// Step 2: Ask user for a color to add at the end
let newColor = prompt("Which color do you want to add at the end?");

// Step 3: Add color to the end of array
colors.push(newColor);

// Step 4: Display updated array in browser
document.write("Updated Colors Array: <br>");
document.write(colors.join(", "));
// part 3