console.log('🎓 ДЕМОНСТРАЦИЯ СИСТЕМЫ ДЕКАНАТА');
console.log('👨‍💻 Разработчик: Abdullayev Ilxomjon Baxtiyorovich');
console.log('=' .repeat(60));

const Database = require('better-sqlite3');

try {
    const db = new Database('./dekanat.db');
    
    console.log('\n📊 СТАТИСТИКА БАЗЫ ДАННЫХ:');
    console.log('-'.repeat(40));
    
    const stats = {
        students: db.prepare('SELECT COUNT(*) as count FROM students').get().count,
        teachers: db.prepare('SELECT COUNT(*) as count FROM teachers').get().count,
        subjects: db.prepare('SELECT COUNT(*) as count FROM subjects').get().count,
        grades: db.prepare('SELECT COUNT(*) as count FROM grades').get().count
    };
    
    console.log(`👨‍🎓 Студентов в системе: ${stats.students}`);
    console.log(`👨‍🏫 Преподавателей: ${stats.teachers}`);
    console.log(`📚 Предметов: ${stats.subjects}`);
    console.log(`📝 Оценок выставлено: ${stats.grades}`);
    
    console.log('\n🎯 ПРИМЕРЫ ДАННЫХ:');
    console.log('-'.repeat(40));
    
    // Показать несколько студентов
    console.log('\n👨‍🎓 СТУДЕНТЫ:');
    const students = db.prepare('SELECT full_name, student_id, group_name, course FROM students LIMIT 3').all();
    students.forEach(student => {
        console.log(`  • ${student.full_name} (${student.student_id}) - ${student.group_name}, ${student.course} курс`);
    });
    
    // Показать преподавателей
    console.log('\n👨‍🏫 ПРЕПОДАВАТЕЛИ:');
    const teachers = db.prepare('SELECT full_name, department, position FROM teachers LIMIT 3').all();
    teachers.forEach(teacher => {
        console.log(`  • ${teacher.full_name} - ${teacher.position}, ${teacher.department}`);
    });
    
    // Показать предметы
    console.log('\n📚 ПРЕДМЕТЫ:');
    const subjects = db.prepare(`
        SELECT s.name, s.code, s.credits, t.full_name as teacher_name 
        FROM subjects s 
        LEFT JOIN teachers t ON s.teacher_id = t.id 
        LIMIT 3
    `).all();
    subjects.forEach(subject => {
        console.log(`  • ${subject.name} (${subject.code}) - ${subject.credits} кредитов, преп: ${subject.teacher_name || 'Не назначен'}`);
    });
    
    // Показать последние оценки
    console.log('\n📝 ПОСЛЕДНИЕ ОЦЕНКИ:');
    const grades = db.prepare(`
        SELECT s.full_name as student_name, sub.name as subject_name, g.grade, g.grade_type
        FROM grades g
        JOIN students s ON g.student_id = s.id
        JOIN subjects sub ON g.subject_id = sub.id
        ORDER BY g.date_recorded DESC
        LIMIT 5
    `).all();
    grades.forEach(grade => {
        console.log(`  • ${grade.student_name}: ${grade.grade} по предмету "${grade.subject_name}" (${grade.grade_type})`);
    });
    
    console.log('\n✅ ВОЗМОЖНОСТИ СИСТЕМЫ:');
    console.log('-'.repeat(40));
    console.log('  ✓ Полный CRUD для всех сущностей');
    console.log('  ✓ Современный веб-интерфейс');
    console.log('  ✓ Адаптивный дизайн');
    console.log('  ✓ Поиск и фильтрация');
    console.log('  ✓ Статистика в реальном времени');
    console.log('  ✓ Связанные таблицы БД');
    console.log('  ✓ Валидация данных');
    
    console.log('\n🚀 ЗАПУСК ВЕБА:');
    console.log('-'.repeat(40));
    console.log('  1. npm install');
    console.log('  2. node simple-server.js');
    console.log('  3. Открыть http://localhost:3000');
    
    console.log('\n🎉 MVP СИСТЕМЫ ДЕКАНАТА ГОТОВ!');
    console.log('💡 Разработчик: Abdullayev Ilxomjon Baxtiyorovich');
    
    db.close();
    
} catch (error) {
    console.error('❌ Ошибка:', error.message);
    console.log('\n💡 Сначала выполните: node create-tables.js && node init-data.js');
}