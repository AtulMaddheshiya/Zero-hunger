const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Temporary storage (for minor project)
let users = [];
let donations = [];

// 🔐 Register API
app.post('/register', (req, res) => {
    const { username, email, dob, password } = req.body;

    if(!username || !email || !password) {
        return res.send("All fields required");
    }

    users.push({ username, email, dob, password });
    res.send("User Registered Successfully");
});

// 🔑 Login API
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username && u.password === password);

    if(user) {
        res.send("Login Successful");
    } else {
        res.send("Invalid Credentials");
    }
});

// 🍱 Donate API
app.post('/donate', (req, res) => {
    const { food, quantity, location } = req.body;

    donations.push({ food, quantity, location });
    res.send("Donation Added");
});

// 📋 Get Donations
app.get('/donations', (req, res) => {
    res.json(donations);
});

// Server start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});