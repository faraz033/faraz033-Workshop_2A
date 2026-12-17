
const express = require('express');
const app = express();

app.use(express.json());

// Sample data
let students = [
    { id: 1, name: "Faraz", age: 20 },
    { id: 2, name: "Rahul", age: 21 }
];

// GET - Fetch all students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST - Add a new student
app.post('/students', (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name,
        age: req.body.age
    };

    students.push(student);
    res.status(201).json(student);
});

// PUT - Update a student
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).send("Student not found");
    }

    student.name = req.body.name;
    student.age = req.body.age;

    res.json(student);
});

// DELETE - Delete a student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({ message: "Student deleted successfully" });
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
