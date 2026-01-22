// Import necessary modules
const express = require('express');
const bcrypt = require('bcrypt');
const mysql = require('mysql');
const jwt = require('jsonwebtoken');

// Create a router for user authentication
const router = express.Router();

// Set up MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'tic_tac_toe'
});

// Connect to the database
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the MySQL database.');
});

// User registration route
router.post('/register', (req, res) => {
    const { username, email, password } = req.body;

    // Hash the password
    bcrypt.hash(password, 10, (err, hash) => {
        if (err) {
            return res.status(500).json({ error: 'Error hashing password' });
        }

        // Insert user into the database
        const query = 'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)';
        db.query(query, [username, email, hash], (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Error registering user' });
            }
            res.status(201).json({ message: 'User registered successfully' });
        });
    });
});

// User login route
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Fetch user from the database
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error fetching user' });
        }

        if (results.length === 0) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        const user = results[0];

        // Compare the provided password with the stored hash
        bcrypt.compare(password, user.password_hash, (err, isMatch) => {
            if (err) {
                return res.status(500).json({ error: 'Error comparing passwords' });
            }

            if (!isMatch) {
                return res.status(401).json({ error: 'Invalid email or password' });
            }

            // Generate JWT
            const token = jwt.sign(
                { id: user.id, username: user.username, email: user.email },
                'your_jwt_secret', // Replace with a secure secret key
                { expiresIn: '1h' }
            );

            res.status(200).json({ message: 'Login successful', token });
        });
    });
});

// User logout route
router.post('/logout', (req, res) => {
    // Clear user session or token
    // This is a placeholder for session/token clearing logic
    res.status(200).json({ message: 'Logout successful' });
});

/**
 * Middleware to verify JWT
 */
const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(403).json({ error: 'No token provided' });
    }

    jwt.verify(token, 'your_jwt_secret', (err, decoded) => {
        if (err) {
            return res.status(401).json({ error: 'Failed to authenticate token' });
        }
        req.user = decoded;
        next();
    });
};

/**
 * Route to update game statistics
 */
router.post('/update-stats', verifyToken, (req, res) => {
    const { userId, gamesWon, gamesLost } = req.body;

    const query = `
        INSERT INTO game_statistics (user_id, games_won, games_lost)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE
        games_won = games_won + VALUES(games_won),
        games_lost = games_lost + VALUES(games_lost)
    `;

    db.query(query, [userId, gamesWon, gamesLost], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Error updating game statistics' });
        }
        res.status(200).json({ message: 'Game statistics updated successfully' });
    });
});

/**
 * Route to retrieve game statistics
 */
router.get('/stats/:userId', verifyToken, (req, res) => {
    const { userId } = req.params;

    const query = 'SELECT * FROM game_statistics WHERE user_id = ?';
    db.query(query, [userId], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Error retrieving game statistics' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: 'No statistics found for this user' });
        }

        res.status(200).json({ statistics: results[0] });
    });
});

module.exports = { router, verifyToken };