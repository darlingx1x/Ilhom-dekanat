console.log('Тест работает!');
const Database = require('better-sqlite3');
console.log('Better-sqlite3 загружен');
const db = new Database('./test.db');
console.log('База данных создана');
db.close();
console.log('База данных закрыта');