const express = require('express');
const path = require('path');

const app = express();

// --- Пункт 3: Обслуговування статичних файлів ---
// Вказуємо Express, що папка 'public' містить статичні файли (CSS, JS, зображення)
app.use(express.static(path.join(__dirname, 'public')));

// --- Пункт 2: Обслуговування HTML файлів ---

// Маршрут для користувачів
app.get('/users', (req, res) => {
    // Використовуємо path.join для правильного шляху до файлу незалежно від ОС
    res.sendFile(path.join(__dirname, 'views', 'users.html'));
});

// Головний маршрут (має бути останнім, якщо використовуємо app.use,
// але з app.get порядок менш критичний, проте краще зберігати логіку)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});