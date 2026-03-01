let students = [];
let choice;

function createStudent() {
    let id = prompt("Enter ID:");
    let name = prompt("Enter Name:");
    let age = Number(prompt("Enter Age:"));
    let gpa = Number(prompt("Enter GPA:"));
    let status = prompt("Enter Status (active/inactive):");

    let newStudent = {
        id: id,
        name: name,
        age: age,
        gpa: gpa,
        status: status
    };

    students.push(newStudent);
    alert("Student added successfully!");
}

function readAllStudents() {
    if (students.length === 0) {
        alert("No students found!");
    } else {
        console.table(students);
    }
}

function filterScholarship() {
    let scholarshipStudents = students.filter(checkScholarship);

    if (scholarshipStudents.length === 0) {
        alert("No scholarship candidates found!");
    } else {
        console.table(scholarshipStudents);
    }
}

function checkScholarship(student) {
    return student.gpa > 8.0;
}

function updateStudent() {
    let updateId = prompt("Enter ID to update:");

    let foundStudent = students.find(function(student) {
        return student.id === updateId;
    });

    if (foundStudent) {
        foundStudent.name = prompt("Enter new name:");
        foundStudent.gpa = Number(prompt("Enter new GPA:"));
        alert("Student updated successfully!");
    } else {
        alert("Student not found!");
    }
}

function deleteStudent() {
    let deleteId = prompt("Enter ID to delete:");

    let index = students.findIndex(function(student) {
        return student.id === deleteId;
    });

    if (index !== -1) {
        students.splice(index, 1);
        alert("Student deleted successfully!");
    } else {
        alert("Student not found!");
    }
}

function complianceVerification() {

    let hasUnder18 = students.some(checkUnder18);
    let allActive = students.every(checkAllActive);

    console.log("Is there any student under 18?", hasUnder18);
    console.log("Are all students active?", allActive);

    alert("Check console for compliance results.");
}

function checkUnder18(student) {
    return student.age < 18;
}

function checkAllActive(student) {
    return student.status === "active";
}

function academicStatistics() {

    if (students.length === 0) {
        alert("No students available.");
        return;
    }

    let totalGPA = students.reduce(calculateTotalGPA, 0);
    let averageGPA = totalGPA / students.length;

    alert("Average GPA: " + averageGPA.toFixed(2));
}

function calculateTotalGPA(total, student) {
    return total + student.gpa;
}

function dataNormalization() {

    let normalizedList = students.map(convertNameToUpperCase);

    console.table(normalizedList);
    alert("Normalized data displayed in console.");
}

function convertNameToUpperCase(student) {
    return {
        id: student.id,
        name: student.name.toUpperCase(),
        age: student.age,
        gpa: student.gpa,
        status: student.status
    };
}

while (choice !== "0") {

    choice = prompt(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
Choose an option:
`);

    switch (choice) {
        case "1":
            createStudent();
            break;
        case "2":
            readAllStudents();
            break;
        case "3":
            filterScholarship();
            break;
        case "4":
            updateStudent();
            break;
        case "5":
            deleteStudent();
            break;
        case "6":
            complianceVerification();
            break;
        case "7":
            academicStatistics();
            break;
        case "8":
            dataNormalization();
            break;
        case "0":
            alert("Exiting program...");
            break;
        default:
            alert("Invalid option!");
    }
}