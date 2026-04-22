
const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');

const app = express();

// Middlewares
app.use(bodyParser.json());  // Parse JSON-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));  // Parse URL-encoded bodies
app.use(express.static('public'));  // Serve static files
app.use(express.static('fonicy-html' + '/public'));  // Serve static files from the public directory


// MySQL connection setup
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234', // Ensure no trailing space in the password
    database: 'farewell'
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        process.exit(1);  // Terminate the process if the database connection fails
    }
    console.log('Connected to database');
});

// Route to serve the main page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// POST endpoint to submit an event
app.post('/submit-event', (req, res) => {
    const { event_name, event_date, event_location, event_budget } = req.body;
    console.log('Received:', event_name, event_date, event_location, event_budget);  // Log to verify data is received correctly

    if (!event_name || !event_date || !event_location || !event_budget) {
        // Simple validation to check if all fields are provided
        res.status(400).send("Please fill all required fields.");
        return;
    }

    const sql = `INSERT INTO event (event_name, event_date, event_location, event_budget) VALUES (?, ?, ?, ?)`;
    db.query(sql, [event_name, event_date, event_location, event_budget], (err, result) => {
        if (err) {
            console.error('Failed to insert event:', err);
            res.status(500).send(`Error inserting event into database: ${err.message}`);
            return;
        }
        console.log('Event inserted successfully:', result);
        res.send('Event Submitted Successfully!');
    });
});

// Server setup
const port = 8080;
app.listen(port, () => {
    console.log(`Server running on port http://localhost:${port}`);
});
