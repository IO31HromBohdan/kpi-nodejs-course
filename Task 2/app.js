const express = require('express');

const app = express();

app.use((req, res, next) => {
    console.log('First Middleware: Request received!');
    next(); 
});

app.use((req, res, next) => {
    console.log('Second Middleware: Moving to routes...');
    next();
});

app.use('/users', (req, res, next) => {
    res.send('<h1>The Users Page</h1><ul><li>User A</li><li>User B</li></ul>');
});

app.use('/', (req, res, next) => {
    res.send('<h1>Welcome to the Express.js Server!</h1>');
});

app.listen(3000);