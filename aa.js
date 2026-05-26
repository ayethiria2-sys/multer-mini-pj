const multer = require('multer');
const path = require('path');
const upload = multer({ dest: 'uploads/' });
const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send("<h1>Welcome to Mini Project!</h1>");
});

app.post('/upload', upload.single('myFile'), (req, res) => {
    if (!req.file) return res.status(400).send("No file uploaded.");
    res.send(`File uploaded successfully: ${req.file.filename}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});