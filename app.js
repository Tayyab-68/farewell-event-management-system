require('dotenv').config();

const express = require('express');
const path = require('path');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 8080;

// Configure MySQL database connection
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'farewell'
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return process.exit(1);
    }
    console.log('Connected to the database');
});

// Middlewares to parse JSON and urlencoded data and serve static files
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(express.static('views'));

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

app.get('/signupTeachers', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'signupTeachers.html'));
});

app.get('/signupStudents', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'signupStudents.html'));
});


app.get('/menu-selection', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'menu-selection.html'));
});
//event form for database
app.post('/submit-event', (req, res) => {
    const { event_name, event_date, event_location, event_budget } = req.body;

    if (!event_name || !event_date || !event_location || !event_budget) {
        return res.status(400).send('Please fill all required fields.');
    }

    const sql = `INSERT INTO event (event_name, event_date, event_location, event_budget) VALUES (?, ?, ?, ?)`;
    db.query(sql, [event_name, event_date, event_location, event_budget], (err, result) => {
        if (err) {
            console.error('Failed to insert event:', err);
            return res.status(500).send(`Error inserting event: ${err.message}`);
        }
        res.send('Event Submitted Successfully!');
    });
});
// Student signup
app.post('/signup-student', (req, res) => {
    const { studentId, firstname, lastname, email, phoneNumber, studentBatch } = req.body;

    if (!studentId || !firstname || !lastname || !email || !phoneNumber || !studentBatch) {
        return res.status(400).send('Please fill all required fields.');
    }

    const sql = `INSERT INTO student (student_id, first_name, last_name, email, phone_number, batch) VALUES (?, ?, ?, ?, ?, ?)`;
    db.query(sql, [studentId, firstname, lastname, email, phoneNumber, studentBatch], (err, result) => {
        if (err) {
            console.error('Failed to insert student:', err);
            return res.status(500).send(`Error registering student: ${err.message}`);
        }
        console.log('Student signed up successfully:', result);
        res.send('Student Signed Up Successfully!');
    });
});




///teachers form for database ///
app.post('/signup-teacher', (req, res) => {
    const { teacherId, firstName, lastName, email, department, phoneNumber, invitesFamily, familyCount } = req.body;
    console.log('Received teacher signup:', firstName, lastName, email, department, phoneNumber, invitesFamily, familyCount);

    if (!teacherId || !firstName || !lastName || !email || !department || !phoneNumber || !invitesFamily || !familyCount) {
        res.status(400).send("Please fill all required fields.");
        return;
    }

    const sql = `INSERT INTO teacher (teacher_id, first_name, last_name, email, department, phone_number, invites_family, family_count) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    db.query(sql, [teacherId, firstName, lastName, email, department, phoneNumber, invitesFamily, familyCount], (err, result) => {
        if (err) {
            console.error('Failed to insert teacher:', err);
            res.status(500).send(`Error inserting teacher into database: ${err.message}`);
            return;
        }
        console.log('Teacher signed up successfully:', result);
        res.send('Teacher Signed Up Successfully!');
    });
});

// Menu item submission
app.post('/submit-menu', (req, res) => {
    const { item_name, item_description, price } = req.body;

    if (!item_name || !price) {
        return res.status(400).send('Item name and price are required.');
    }

    const sql = 'INSERT INTO menu (item_name, item_description, price) VALUES (?, ?, ?)';
    db.query(sql, [item_name, item_description, price], (err, result) => {
        if (err) {
            console.error('Failed to insert menu item:', err);
            return res.status(500).send(`Error inserting menu item: ${err.message}`);
        }
        res.send('Menu item submitted successfully!');
    });
});


///budeget database
app.post('/submit-budget', (req, res) => {
    const { total_budget, miscellaneous_budget, category, allocated_budget, budget_spent } = req.body;
    const sql = `INSERT INTO budget (total_budget, miscellaneous_budget, category, allocated_budget, budget_spent) VALUES (?, ?, ?, ?, ?)`;
    db.query(sql, [total_budget, miscellaneous_budget, category, allocated_budget, budget_spent], (err, result) => {
        if (err) {
            console.error('Failed to insert budget:', err);
            res.status(500).send(`Error inserting budget into database: ${err.message}`);
            return;
        }
        res.json({ message: 'Budget Submitted Successfully!' }); // Sending a JSON response
    });
});



// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
