console.log('🚀 Запуск тестового сервера...');

const express = require('express');
console.log('✅ Express загружен');

const app = express();
const PORT = 3000;

console.log('🔄 Настройка middleware...');
app.set('view engine', 'ejs');
app.use(express.static('public'));

console.log('🔄 Настройка маршрутов...');
app.get('/', (req, res) => {
    res.send('<h1>Тестовый сервер работает!</h1>');
});

console.log('🔄 Запуск сервера...');
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`📊 Доступен по адресу: http://localhost:${PORT}`);
});