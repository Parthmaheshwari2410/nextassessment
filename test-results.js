import buildStudentResults from "./utils/buildStudentResults.js";

const students = [
    { id: 1, name: "Ira" },
    { id: 2, name: "Dev" }
];

const marks = [
    { studentId: 1, subject: "JS", mark: 80 },
    { studentId: 1, subject: "DB", mark: 32 },
    { studentId: 2, subject: "JS", mark: 75 }
];

const results = buildStudentResults(students, marks);

console.log(results);