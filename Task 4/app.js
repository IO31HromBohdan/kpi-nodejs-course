const express = require('express');
const bodyParser = require('body-parser');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(bodyParser.urlencoded({ extended: false }));

const users = [];

app.get('/', (req, res) => {
    res.render('index', { pageTitle: 'Add User' });
});

app.get('/users', (req, res) => {
    res.render('users', { pageTitle: 'Users List', usersList: users });
});

app.post('/add-user', (req, res) => {
    users.push({ name: req.body.username });
    res.redirect('/users');
});

app.listen(3000);