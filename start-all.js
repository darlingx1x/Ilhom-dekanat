console.log('🎓 СИСТЕМА ДЕКАНАТА - ПОЛНЫЙ ЗАПУСК');
console.log('👨‍💻 Разработчик: Abdullayev Ilxomjon Baxtiyorovich');
console.log('=' .repeat(60));

const { spawn } = require('child_process');
const Database = require('better-sqlite3');

// Проверяем базу данных
console.log('\n📊 Проверка базы данных...');
try {
    const db = new Database('./dekanat.db');
    const stats = {
        students: db.prepare('SELECT COUNT(*) as count FROM students').get().count,
        teachers: db.prepare('SELECT COUNT(*) as count FROM teachers').get().count,
        subjects: db.prepare('SELECT COUNT(*) as count FROM subjects').get().count,
        grades: db.prepare('SELECT COUNT(*) as count FROM grades').get().count
    };
    
    console.log(`✅ База данных готова:`);
    console.log(`   👨‍🎓 Студентов: ${stats.students}`);
    console.log(`   👨‍🏫 Преподавателей: ${stats.teachers}`);
    console.log(`   📚 Предметов: ${stats.subjects}`);
    console.log(`   📝 Оценок: ${stats.grades}`);
    
    db.close();
} catch (error) {
    console.log('❌ Ошибка базы данных:', error.message);
    console.log('💡 Выполните: node create-tables.js && node init-data.js');
    process.exit(1);
}

console.log('\n🚀 ДОСТУПНЫЕ СЕРВЕРЫ:');
console.log('-'.repeat(40));
console.log('1️⃣  ДЕМО ВЕРСИЯ (простая)');
console.log('   📍 Порт: 3000');
console.log('   🌐 URL: http://localhost:3000');
console.log('   📝 Команда: node simple-server.js');
console.log('');
console.log('2️⃣  ПОЛНАЯ СИСТЕМА (рекомендуется)');
console.log('   📍 Порт: 3001');
console.log('   🌐 URL: http://localhost:3001');
console.log('   📝 Команда: node full-server.js');

console.log('\n📋 СТРАНИЦЫ ПОЛНОЙ СИСТЕМЫ:');
console.log('-'.repeat(40));
console.log('🏠 Главная: http://localhost:3001/');
console.log('👨‍🎓 Студенты: http://localhost:3001/students');
console.log('👨‍🏫 Преподаватели: http://localhost:3001/teachers');
console.log('📚 Предметы: http://localhost:3001/subjects');
console.log('📊 Оценки: http://localhost:3001/grades');
console.log('📈 API: http://localhost:3001/api/stats');

console.log('\n✨ ВОЗМОЖНОСТИ СИСТЕМЫ:');
console.log('-'.repeat(40));
console.log('✅ Полный CRUD для всех сущностей');
console.log('✅ Современный адаптивный интерфейс');
console.log('✅ Связанные таблицы базы данных');
console.log('✅ Поиск и фильтрация данных');
console.log('✅ Статистика в реальном времени');
console.log('✅ Валидация форм');
console.log('✅ Responsive дизайн');

console.log('\n🎯 РЕКОМЕНДАЦИЯ:');
console.log('-'.repeat(40));
console.log('Запустите полную систему командой:');
console.log('👉 node full-server.js');
console.log('');
console.log('Затем откройте в браузере:');
console.log('👉 http://localhost:3001');

console.log('\n🎉 MVP СИСТЕМЫ ДЕКАНАТА ГОТОВ К ДЕМОНСТРАЦИИ!');
console.log('💡 Разработчик: Abdullayev Ilxomjon Baxtiyorovich');