// In server.js
const express = require('express');
const { Pool } = require('pg'); // <-- This is the PostgreSQL driver
const bcrypt = require('bcryptjs');

const app = express();
const port = 3001;

// --- 1. DATABASE CONNECTION ---
// This is your exact connection string from Supabase
const connectionString = 'postgresql://postgres:nirjhar-ecosystem@db.gkonlunkdyezrglsemww.supabase.co:5432/postgres';

const pool = new Pool({
    connectionString: connectionString,
});

// This line lets your API read JSON data from the app
app.use(express.json());

// --- 2. API ENDPOINTS ---
app.post('/api/users/register', async (req, res) => {
    try {
        // 1. Get data from the app's form
        const { fullName, phone, email, username, password, role } = req.body;

        // 2. Validation
        if (!username || !password || !role) {
            return res.status(400).json({ error: "Username, password, and role are required." });
        }
        
        // 3. Hash the password
        const salt = await bcrypt.genSalt(10);
        const password_hash = await bcrypt.hash(password, salt);

        // 4. SQL command (PostgreSQL uses $1, $2 instead of ?)
        const sql = `
            INSERT INTO Users 
            (full_name, phone_number, email, username, password_hash, role) 
            VALUES ($1, $2, $3, $4, $5, $6)
        `;
        
        // 5. Connect, run the command, and release
        const client = await pool.connect();
        await client.query(sql, [fullName, phone, email, username, password_hash, role]);
        client.release();

        // 6. Send a success message back to the app
        res.status(201).json({ success: "User registered successfully!" });

    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({ error: "Database error. Is the username/phone/email already taken?" });
    }
});

// --- 3. START THE API SERVER ---
app.listen(port, () => {
    console.log(`API Server is running at http://localhost:${port}`);
});