const express = require('express');
const bodyParser = require('body-parser');

const app = express();

// Налаштовуємо EJS як шаблонізатор
app.set('view engine', 'ejs');
app.set('views', 'views'); // вказуємо, що шаблони лежать в папці views

// Middleware для парсингу даних з форми (application/x-www-form-urlencoded)
app.use(bodyParser.urlencoded({ extended: false }));

// Масив для зберігання користувачів (в пам'яті сервера)
const users = [];

// Маршрут GET "/" - відображає форму
app.get('/', (req, res, next) => {
    res.render('index', { pageTitle: 'Add User' });
});

// Маршрут GET "/users" - відображає список користувачів
app.get('/users', (req, res, next) => {
    res.render('users', { 
        pageTitle: 'Users List',
        usersList: users // Передаємо масив у шаблон
    });
});

// Маршрут POST "/add-user" - обробляє відправку форми
app.post('/add-user', (req, res, next) => {
    // req.body.username береться з атрибута name="username" у формі
    users.push({ name: req.body.username });
    res.redirect('/users'); // Після додавання перенаправляємо на список
});

// Запуск сервера
app.listen(3000, () => {
    console.log('Server running on port 3000');
});