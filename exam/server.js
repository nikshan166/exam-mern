const express = require("express");
const app = express();

const students = [
    { id: 1, name: "Rahul", course: "MERN", status: "Active" },
    { id: 2, name: "priya", course: "java", status: "Active" },
     { id: 2, name: "Aman", course: "MERN", status: "Active" },
      { id: 2, name: "priya", course: "Python", status: "Active" }
];

app.get("/api/data", (req, res) => {
    res.json(students);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

console.log("Request recived");
fetch("http://localhost:3000/api/students")
fetch("http://localhost:3000/api/students/active")
fetch("http://localhost:3000/api/students/inactive")
fetch("http://localhost:3000/api/students/count")
.then(response => responce.json())
.then(data => console.log("Data recevied"));
console.log("Processing another request");
