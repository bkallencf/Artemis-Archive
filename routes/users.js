const express = require('express');
const pool = require('../db/db');
const bcrypt = require('bcrypt');
const router = express.Router();
const jwt = require('jsonwebtoken');
const SECRET = 'artemisArchive_2026_exoplanet_csc317';
var app = express();


router.post('/register', async (req, res, next) => { // creates a user, hashes the password, and adds it to the user table
    const {username, email, phoneNumber, password, confirmPassword} = req.body;

    if (password != confirmPassword) {
        return res.status(400).json({ error: 'Passwords do not match' });
    }

    // Hashes the password using bcrypt with a salt factor of 10
    async function hashedPassword(password) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt); 
        return hashedPassword;
    }

    await pool.query(
        'INSERT INTO users (username, email, phone_number, password) VALUES ($1, $2, $3, $4)',
        [username, email, phoneNumber, await hashedPassword(password)]
    );

    return res.redirect('./profile/profile.html');
});

router.post('/login', async (req, res) => { // checks if the username exists, then compares the password to the hashed password in the database
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }
    
    try {
        const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
        const user = result.rows[0];
        if (!user) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }
        const token = jwt.sign({ userId: user.username }, SECRET, { expiresIn: '7d' }); //attempts to create a JWT token
        res.json({ token });
        
    } catch (err) {
        return res.status(500).json({ error: 'Internal server error' });
    }
});

router.post('/profile', (req, res) => 
{
    verifyToken(req, res);
});

function verifyToken(req, res, next) 
{
    const { token } = req.body;
    if (token == null) {
        return res.status(400).json({ error: 'No token found'});
    }

    try {
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded.user;
        res.redirect('./profile/profile.html');
    } catch (err) {
        res.redirect('./profile/login.html');
    }
}

router.post('/my-graphs', async (req, res, next) => {
    const {user} = req.body
    if (user == null) {
        return res.status(400).json({ error: "Failed to populate graphs" });
    }

    try {
        const result = await pool.query('SELECT graphs FROM users WHERE username = $1', [user]);
        return res.json({ graphs: result.rows[0].graphs });
    } catch (err) {
        next(err);
    }
});

router.post('/delete-graphs', async (req, res, next) => {
    const { user, type } = req.body;
    if (user == null) {
        return res.status(400).json({ error: "Failed to populate graphs" });
    }
    try {
        // Deletion from PostgresQL: https://www.postgresql.org/docs/9.3/functions-array.html
        const result = await pool.query('UPDATE users SET graphs = array_remove(graphs, $1) WHERE username = $2', [type, user]);
        return res.status(200).json({ message: "Deleted" });
    } catch (err) {
        next(err);
    }
})

module.exports = router;
