const Database = require('better-sqlite3');

// Подключение к базе данных
const db = new Database('./dekanat.db');

console.log('🚀 Инициализация тестовых данных...');

try {
    // Добавляем преподавателей
    const insertTeacher = db.prepare('INSERT INTO teachers (full_name, department, position, email, phone) VALUES (?, ?, ?, ?, ?)');
    
    const teachers = [
        ['Иванов Иван Иванович', 'Информационные технологии', 'Профессор', 'ivanov@university.edu', '+998 90 123 45 67'],
        ['Петрова Мария Сергеевна', 'Математика', 'Доцент', 'petrova@university.edu', '+998 90 234 56 78'],
        ['Сидоров Петр Александрович', 'Физика', 'Старший преподаватель', 'sidorov@university.edu', '+998 90 345 67 89'],
        ['Козлова Анна Викторовна', 'Экономика', 'Доцент', 'kozlova@university.edu', '+998 90 456 78 90'],
        ['Морозов Дмитрий Николаевич', 'Информационные технологии', 'Преподаватель', 'morozov@university.edu', '+998 90 567 89 01']
    ];
    
    teachers.forEach(teacher => {
        insertTeacher.run(...teacher);
    });
    
    console.log('✅ Добавлено преподавателей:', teachers.length);
    
    // Добавляем предметы
    const insertSubject = db.prepare('INSERT INTO subjects (name, code, credits, teacher_id) VALUES (?, ?, ?, ?)');
    
    const subjects = [
        ['Программирование', 'PROG101', 4, 1],
        ['Базы данных', 'DB201', 3, 1],
        ['Веб-разработка', 'WEB301', 4, 5],
        ['Математический анализ', 'MATH101', 5, 2],
        ['Линейная алгебра', 'MATH201', 4, 2],
        ['Физика', 'PHYS101', 3, 3],
        ['Микроэкономика', 'ECON101', 3, 4],
        ['Макроэкономика', 'ECON201', 3, 4]
    ];
    
    subjects.forEach(subject => {
        insertSubject.run(...subject);
    });
    
    console.log('✅ Добавлено предметов:', subjects.length);
    
    // Добавляем студентов
    const insertStudent = db.prepare('INSERT INTO students (full_name, student_id, group_name, course, email, phone) VALUES (?, ?, ?, ?, ?, ?)');
    
    const students = [
        ['Abdullayev Ilxomjon Baxtiyorovich', 'ST2024001', 'ИТ-21-1', 3, 'abdullayev@student.edu', '+998 90 111 22 33'],
        ['Алиев Рустам Шухратович', 'ST2024002', 'ИТ-21-1', 3, 'aliev@student.edu', '+998 90 222 33 44'],
        ['Каримова Дилноза Азизовна', 'ST2024003', 'ИТ-21-2', 3, 'karimova@student.edu', '+998 90 333 44 55'],
        ['Усманов Жахонгир Олимович', 'ST2024004', 'ИТ-21-2', 3, 'usmanov@student.edu', '+998 90 444 55 66'],
        ['Рахимова Нигора Фарходовна', 'ST2024005', 'ЭК-21-1', 3, 'rahimova@student.edu', '+998 90 555 66 77'],
        ['Турсунов Бахтиёр Нурматович', 'ST2024006', 'ЭК-21-1', 3, 'tursunov@student.edu', '+998 90 666 77 88'],
        ['Хакимова Севара Икромовна', 'ST2024007', 'МТ-21-1', 3, 'hakimova@student.edu', '+998 90 777 88 99'],
        ['Юсупов Азиз Рустамович', 'ST2024008', 'МТ-21-1', 3, 'yusupov@student.edu', '+998 90 888 99 00'],
        ['Назарова Мухлиса Шавкатовна', 'ST2024009', 'ИТ-22-1', 2, 'nazarova@student.edu', '+998 90 999 00 11'],
        ['Исмоилов Фаррух Баходирович', 'ST2024010', 'ИТ-22-1', 2, 'ismoilov@student.edu', '+998 90 000 11 22']
    ];
    
    students.forEach(student => {
        insertStudent.run(...student);
    });
    
    console.log('✅ Добавлено студентов:', students.length);
    
    // Добавляем оценки
    const insertGrade = db.prepare('INSERT INTO grades (student_id, subject_id, grade, grade_type) VALUES (?, ?, ?, ?)');
    
    const grades = [
        [1, 1, 95, 'Экзамен'],
        [1, 2, 88, 'Экзамен'],
        [1, 3, 92, 'Курсовая работа'],
        [2, 1, 78, 'Экзамен'],
        [2, 2, 85, 'Экзамен'],
        [3, 1, 90, 'Экзамен'],
        [3, 4, 87, 'Экзамен'],
        [4, 1, 82, 'Экзамен'],
        [4, 2, 79, 'Экзамен'],
        [5, 7, 91, 'Экзамен'],
        [5, 8, 86, 'Экзамен'],
        [6, 7, 84, 'Экзамен'],
        [7, 4, 93, 'Экзамен'],
        [7, 5, 89, 'Экзамен'],
        [8, 4, 76, 'Экзамен'],
        [9, 1, 94, 'Экзамен'],
        [10, 1, 81, 'Экзамен']
    ];
    
    grades.forEach(grade => {
        insertGrade.run(...grade);
    });
    
    console.log('✅ Добавлено оценок:', grades.length);
    
    // Статистика
    const stats = {
        students: db.prepare('SELECT COUNT(*) as count FROM students').get().count,
        teachers: db.prepare('SELECT COUNT(*) as count FROM teachers').get().count,
        subjects: db.prepare('SELECT COUNT(*) as count FROM subjects').get().count,
        grades: db.prepare('SELECT COUNT(*) as count FROM grades').get().count
    };
    
    console.log('\n📊 Статистика базы данных:');
    console.log(`👨‍🎓 Студентов: ${stats.students}`);
    console.log(`👨‍🏫 Преподавателей: ${stats.teachers}`);
    console.log(`📚 Предметов: ${stats.subjects}`);
    console.log(`📝 Оценок: ${stats.grades}`);
    
    console.log('\n🎉 Инициализация завершена успешно!');
    console.log('💡 Разработчик: Abdullayev Ilxomjon Baxtiyorovich');
    
} catch (error) {
    console.error('❌ Ошибка при инициализации данных:', error);
} finally {
    db.close();
}