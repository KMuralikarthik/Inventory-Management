// server.js

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser'); // You added this to package.json
const mysql = require('mysql2');         // You added this to package.json

const app = express();
const port = 3001; 

// 1. Middleware
app.use(cors()); 
app.use(bodyParser.json()); // Use body-parser for parsing JSON

// 2. Database Connection Configuration
const db = mysql.createConnection({
    host: 'localhost',         // Your MySQL server host (usually localhost)
    user: 'root',              // Your MySQL username
    password: 'Karthik@583', 
    database: 'inventory_db'   // The database name we planned
});

// 3. Connect to MySQL
db.connect(err => {
    if (err) {
        console.error('Error connecting to MySQL:', err.stack);
        return;
    }
    console.log('Successfully connected to MySQL as ID:', db.threadId);
});

// --- API Routes Go Here (Next Step) ---

// Example Root Route (to verify the server is up)
app.get('/', (req, res) => {
  res.send('Inventory Mini Backend is running and connected to DB!');
});


// Start the server
app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});