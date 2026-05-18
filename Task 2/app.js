const express = require('express');

const app = express();

// --- Пункт 2: Два middleware, які логують у консоль ---

// Перший middleware (пропускає запит далі завдяки next())
app.use((req, res, next) => {
    console.log('First Middleware: Request received!');
    next(); 
});

// Другий middleware (пропускає запит далі завдяки next())
app.use((req, res, next) => {
    console.log('Second Middleware: Moving to routes...');
    next();
});

// --- Пункт 3: Обробка маршрутів "/" та "/users" ---

// Важливо: маршрут '/users' має йти ПЕРЕД '/', 
// оскільки `app.use` перевіряє чи ПОЧИНАЄТЬСЯ шлях з вказаного рядка.

// Маршрут "/users"
app.use('/users', (req, res, next) => {
    console.log('Handled /users route');
    res.send('<h1>The Users Page</h1><ul><li>User A</li><li>User B</li></ul>');
});

// Маршрут "/" (Головна сторінка)
app.use('/', (req, res, next) => {
    console.log('Handled / route');
    res.send('<h1>Welcome to the Express.js Server!</h1>');
});

// Запуск сервера
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});