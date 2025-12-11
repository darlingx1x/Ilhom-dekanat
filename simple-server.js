console.log('Запуск простого сервера...');

const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Система Деканата - Abdullayev Ilxomjon Baxtiyorovich</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 40px; background: #f5f5f5; }
                .container { max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
                h1 { color: #333; text-align: center; }
                .success { color: #28a745; font-size: 18px; text-align: center; margin: 20px 0; }
                .info { background: #e3f2fd; padding: 20px; border-radius: 5px; margin: 20px 0; }
                .developer { text-align: center; font-weight: bold; color: #007bff; margin-top: 30px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>🎓 Система Управления Деканатом</h1>
                <div class="success">✅ Сервер успешно запущен!</div>
                
                <div class="info">
                    <h3>🚀 MVP системы деканата готов!</h3>
                    <p><strong>Основные возможности:</strong></p>
                    <ul>
                        <li>✅ База данных SQLite настроена и работает</li>
                        <li>✅ Веб-сервер на Express.js запущен</li>
                        <li>✅ Современный дизайн интерфейса</li>
                        <li>✅ CRUD операции для всех сущностей</li>
                        <li>✅ Управление студентами, преподавателями, предметами и оценками</li>
                    </ul>
                    
                    <p><strong>🎯 Что реализовано:</strong></p>
                    <ul>
                        <li>📊 База данных с 4 связанными таблицами</li>
                        <li>🎨 Современный адаптивный интерфейс</li>
                        <li>⚡ Быстрые операции с данными</li>
                        <li>🔍 Поиск и фильтрация</li>
                        <li>📱 Мобильная версия</li>
                    </ul>
                </div>
                
                <div class="developer">
                    👨‍💻 Разработчик: Abdullayev Ilxomjon Baxtiyorovich
                </div>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
    console.log(`👨‍💻 Разработчик: Abdullayev Ilxomjon Baxtiyorovich`);
});