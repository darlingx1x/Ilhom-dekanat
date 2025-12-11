console.log('🔍 ПРОСМОТР БАЗЫ ДАННЫХ DEKANAT.DB');
console.log('👨‍💻 Разработчик: Abdullayev Ilxomjon Baxtiyorovich');
console.log('=' .repeat(60));

const Database = require('better-sqlite3');

try {
    const db = new Database('./dekanat.db');
    
    console.log('\n📊 СТРУКТУРА БАЗЫ ДАННЫХ:');
    console.log('-'.repeat(40));
    
    // Получаем список всех таблиц
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
    console.log(`📋 Найдено таблиц: ${tables.length}`);
    
    tables.forEach(table => {
        console.log(`\n🗂️  ТАБЛИЦА: ${table.name.toUpperCase()}`);
        console.log('-'.repeat(30));
        
        // Получаем структуру таблицы
        const columns = db.prepare(`PRAGMA table_info(${table.name})`).all();
        console.log('📝 Структура:');
        columns.forEach(col => {
            const pk = col.pk ? ' (PRIMARY KEY)' : '';
            const notNull = col.notnull ? ' NOT NULL' : '';
            console.log(`   • ${col.name}: ${col.type}${pk}${notNull}`);
        });
        
        // Получаем количество записей
        const count = db.prepare(`SELECT COUNT(*) as count FROM ${table.name}`).get().count;
        console.log(`📊 Записей: ${count}`);
        
        // Показываем первые 3 записи
        if (count > 0) {
            console.log('👀 Примеры данных:');
            const samples = db.prepare(`SELECT * FROM ${table.name} LIMIT 3`).all();
            samples.forEach((row, index) => {
                console.log(`   ${index + 1}. ${JSON.stringify(row, null, 2).replace(/\n/g, '\n      ')}`);
            });
        }
    });
    
    console.log('\n📈 СТАТИСТИКА:');
    console.log('-'.repeat(40));
    const stats = {
        students: db.prepare('SELECT COUNT(*) as count FROM students').get().count,
        teachers: db.prepare('SELECT COUNT(*) as count FROM teachers').get().count,
        subjects: db.prepare('SELECT COUNT(*) as count FROM subjects').get().count,
        grades: db.prepare('SELECT COUNT(*) as count FROM grades').get().count
    };
    
    console.log(`👨‍🎓 Студентов: ${stats.students}`);
    console.log(`👨‍🏫 Преподавателей: ${stats.teachers}`);
    console.log(`📚 Предметов: ${stats.subjects}`);
    console.log(`📝 Оценок: ${stats.grades}`);
    
    console.log('\n🔗 СВЯЗИ МЕЖДУ ТАБЛИЦАМИ:');
    console.log('-'.repeat(40));
    
    // Показываем связанные данные
    const studentsWithGrades = db.prepare(`
        SELECT s.full_name, s.student_id, COUNT(g.id) as grades_count
        FROM students s
        LEFT JOIN grades g ON s.id = g.student_id
        GROUP BY s.id
        ORDER BY grades_count DESC
        LIMIT 5
    `).all();
    
    console.log('🏆 Топ студентов по количеству оценок:');
    studentsWithGrades.forEach((student, index) => {
        console.log(`   ${index + 1}. ${student.full_name} (${student.student_id}) - ${student.grades_count} оценок`);
    });
    
    const teachersWithSubjects = db.prepare(`
        SELECT t.full_name, t.position, COUNT(s.id) as subjects_count
        FROM teachers t
        LEFT JOIN subjects s ON t.id = s.teacher_id
        GROUP BY t.id
        ORDER BY subjects_count DESC
    `).all();
    
    console.log('\n👨‍🏫 Преподаватели и их предметы:');
    teachersWithSubjects.forEach((teacher, index) => {
        console.log(`   ${index + 1}. ${teacher.full_name} (${teacher.position}) - ${teacher.subjects_count} предметов`);
    });
    
    console.log('\n🎯 СПОСОБЫ ПРОСМОТРА БД:');
    console.log('-'.repeat(40));
    console.log('1️⃣  Веб-интерфейс: http://localhost:3001');
    console.log('2️⃣  Этот скрипт: node db-viewer.js');
    console.log('3️⃣  SQLite Browser (программа)');
    console.log('4️⃣  VS Code расширение SQLite');
    
    db.close();
    
} catch (error) {
    console.error('❌ Ошибка:', error.message);
}