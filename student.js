
// 1. Create a list of five students
const students = [
    { name: "mubarak", className: "SS1", score: 75 },
    { name: "abdul", className: "SS2", score: 80 },
    { name: "salisu", className: "SS1", score: 65 },
    { name: "aliyu", className: "SS3", score: 90 },
    { name: "Ibrahim", className: "SS2", score: 55 }
];

// Print how many students there are
console.log("Number of students:", students.length);

// 2. Function to add a student
function addStudent(list, student) {
    list.push(student);
}

// Add a sixth student
addStudent(students, {
    name: "shukran",
    className: "SS3",
    score: 85
});

console.log("Updated student list:", students);

// 3. Function to find student by name
function findByName(list, name) {
    return list.find(student => student.name === name);
}

console.log("Student found:", findByName(students, "Aisha"));

// 4. Function to calculate class average
function classAverage(list) {
    const total = list.reduce((sum, student) => sum + student.score, 0);
    return total / list.length;
}

console.log("Class average:", classAverage(students));

// 5. Convert list to JSON text
const jsonText = JSON.stringify(students, null, 2);
console.log("JSON text:", jsonText);

// Convert JSON text back to a JavaScript list
const newStudents = JSON.parse(jsonText);

// Print the first student's name
console.log("First student's name:", newStudents[0].name);

// 6. Extra task: Find the top student
function topStudent(list) {
    return list.reduce((top, student) =>
        student.score > top.score ? student : top
    );
}

console.log("Top student:", topStudent(students));
