
const express = require('express');
const fs = require('fs');

const app = express();

// Home route
app.get('/', (req, res) => {
    fs.readFile('.\page\home.html', 'utf8', (err, data) => {
        res.send(data);
    });
});

// About route
app.get('/about', (req, res) => {
    fs.readFile('.\page\about.html', 'utf8', (err, data) => {
        res.send(data);
    });
});

//contact route
app.get('/contact', (req, res) => {
    fs.readFile('.\page\contact.html', 'utf8', (err, data) => {
        res.send(data);
    });
});

app.listen(8000, () => {
    console.log('Server running at http://localhost:8000')
});