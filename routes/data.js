const express = require('express');
const pool = require('../db/db');
const router = express.Router();

router.post('/data', async(req, res, next) => {
    const {dataFields, column, operator, value} = req.body;
    // Check if the data fields are empty; if they are return an error
    if (dataFields.length == 0) {
        return res.status(400).json({ error: "No specified data to search for" });
    }

    // Ensures that dataFields is an array before building the query
    // isArray check from MDN: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray
    if (!Array.isArray(dataFields)) {
        dataFields = [dataFields];
    }

    // Build the query
    let query = 'SELECT ' + dataFields[0];
    for (let i = 1; i < dataFields.length; i++) {
        query += ', ' + dataFields[i];
    }
    query += ' FROM exoplanets'
    if (column != null) {
        query += ' WHERE ' + column + ' ' + operator + ' \'' + value + '\'';
    }

    try {
        // Search the database for the data fields and filter via the given specifications
        const { rows } = await pool.query(query);
        
        if (rows.length == 0) {
            return res.status(500).json({ error: "Lookup of specified data failed" });
        }

        return res.json({ planets: rows });
    } catch (err) {
        next(err);
    }
});

router.post('/table', async(req, res, next) => {
    const {dataFields} = req.body;

    // Build the query for the table
    // Unique sorting from Stack Overflow: https://stackoverflow.com/questions/16913969/postgres-distinct-but-only-for-one-column
    let query = 'SELECT DISTINCT ON (' + dataFields[0] + ') ' + dataFields[0];
    for (let i = 1; i < dataFields.length; i++) {
        query += ', ' + dataFields[i];
    }
    query += ' FROM exoplanets ORDER BY ' + dataFields[0] + ', ' + dataFields[1];

    try {
        // Search the database for the given fields
        const { rows } = await pool.query(query);

        if (rows.length == 0) {
            return res.status(500).json({ error: "Lookup of specified data failed" });
        }

        return res.json({ stars: rows});
    } catch (err) {
        next(err);
    }
});

router.post('/new-graph', async (req, res, next) => {
    const { type, user } = req.body;

    if (type == null) {
        return res.status(400).json({ error: "Unable to add graph to user profile" });
    }

    // Use of PostgreSQL arrays from the documentation: https://www.postgresql.org/docs/current/arrays.html
    try {
        await pool.query("UPDATE users SET graphs = array_append(graphs, $1) WHERE username = $2;", [type, user]);
        // TODO: What kind of message to send w/ 200? error?
        const result = await pool.query("SELECT graphs FROM users WHERE username = 'Artemis';");
        return res.status(200);
    } catch (err) {
        next(err);
    }
});

module.exports = router;