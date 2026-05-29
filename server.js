const { networkInterfaces } = require('os');
var message = 'CSC-317 node/express app \n'
         + 'This uses nodeJS, express, and express.static\n'
         + 'to \"serve\" the files in the ./public/ dir!\n';

require('dotenv').config();
var express = require('express');
var app = express();
var port = 3001;

var path = require('path');
var StaticDirectory = path.join(__dirname, 'public');
app.use(express.static(StaticDirectory));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

const authRouter = require('./routes/users');
const planetRouter = require('./routes/data');
app.use('/', authRouter);
app.use('/', planetRouter);

app.listen(port, () => {
    console.log(`Listening on http://127.0.0.1:${port}/`);
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ "Message": err.message });
});

console.log(message);