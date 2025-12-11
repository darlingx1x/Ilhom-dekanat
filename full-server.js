console.log('🚀 Запуск полной системы деканата...');

const express = require('express');
const Database = require('better-sqlite3');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');

console.log('✅ Модули загружены');

const app = express();
const PORT = 3001; // Используем другой порт

console.log('🔄 Подключение к базе данных...');
const db = new Database('./dekanat.db');
console.log('✅ Подключение к SQLite базе данных успешно');

// Middleware
console.log('🔄 Настройка middleware...');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));

console.log('🔄 Настройка маршрутов...');

// Main page
app.get('/', (req, res) => {
    res.render('index');
});

// Students routes
app.get('/students', (req, res) => {
    try {
        const students = db.prepare('SELECT * FROM students ORDER BY full_name').all();
        res.render('students/index', { students });
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка базы данных');
    }
});

app.get('/students/new', (req, res) => {
    res.render('students/new');
});

app.post('/students', (req, res) => {
    const { full_name, student_id, group_name, course, email, phone } = req.body;
    
    try {
        const stmt = db.prepare('INSERT INTO students (full_name, student_id, group_name, course, email, phone) VALUES (?, ?, ?, ?, ?, ?)');
        stmt.run(full_name, student_id, group_name, course, email, phone);
        res.redirect('/students');
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка при добавлении студента');
    }
});

app.get('/students/:id/edit', (req, res) => {
    try {
        const student = db.prepare('SELECT * FROM students WHERE id = ?').get(req.params.id);
        if (!student) {
            return res.status(404).send('Студент не найден');
        }
        res.render('students/edit', { student });
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка базы данных');
    }
});

app.put('/students/:id', (req, res) => {
    const { full_name, student_id, group_name, course, email, phone } = req.body;
    
    try {
        const stmt = db.prepare('UPDATE students SET full_name = ?, student_id = ?, group_name = ?, course = ?, email = ?, phone = ? WHERE id = ?');
        stmt.run(full_name, student_id, group_name, course, email, phone, req.params.id);
        res.redirect('/students');
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка при обновлении студента');
    }
});

app.delete('/students/:id', (req, res) => {
    try {
        const stmt = db.prepare('DELETE FROM students WHERE id = ?');
        stmt.run(req.params.id);
        res.redirect('/students');
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка при удалении студента');
    }
});

// Teachers routes
app.get('/teachers', (req, res) => {
    try {
        const teachers = db.prepare('SELECT * FROM teachers ORDER BY full_name').all();
        res.render('teachers/index', { teachers });
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка базы данных');
    }
});

app.get('/teachers/new', (req, res) => {
    res.render('teachers/new');
});

app.post('/teachers', (req, res) => {
    const { full_name, department, position, email, phone } = req.body;
    
    try {
        const stmt = db.prepare('INSERT INTO teachers (full_name, department, position, email, phone) VALUES (?, ?, ?, ?, ?)');
        stmt.run(full_name, department, position, email, phone);
        res.redirect('/teachers');
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка при добавлении преподавателя');
    }
});

// Subjects routes
app.get('/subjects', (req, res) => {
    try {
        const subjects = db.prepare(`
            SELECT s.*, t.full_name as teacher_name 
            FROM subjects s 
            LEFT JOIN teachers t ON s.teacher_id = t.id 
            ORDER BY s.name
        `).all();
        res.render('subjects/index', { subjects });
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка базы данных');
    }
});

app.get('/subjects/new', (req, res) => {
    try {
        const teachers = db.prepare('SELECT * FROM teachers ORDER BY full_name').all();
        res.render('subjects/new', { teachers });
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка базы данных');
    }
});

app.post('/subjects', (req, res) => {
    const { name, code, credits, teacher_id } = req.body;
    
    try {
        const stmt = db.prepare('INSERT INTO subjects (name, code, credits, teacher_id) VALUES (?, ?, ?, ?)');
        stmt.run(name, code, credits, teacher_id || null);
        res.redirect('/subjects');
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка при добавлении предмета');
    }
});

// Grades routes
app.get('/grades', (req, res) => {
    try {
        const grades = db.prepare(`
            SELECT g.*, s.full_name as student_name, s.student_id, sub.name as subject_name
            FROM grades g
            JOIN students s ON g.student_id = s.id
            JOIN subjects sub ON g.subject_id = sub.id
            ORDER BY g.date_recorded DESC
        `).all();
        res.render('grades/index', { grades });
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка базы данных');
    }
});

app.get('/grades/new', (req, res) => {
    try {
        const students = db.prepare('SELECT * FROM students ORDER BY full_name').all();
        const subjects = db.prepare('SELECT * FROM subjects ORDER BY name').all();
        res.render('grades/new', { students, subjects });
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка базы данных');
    }
});

app.post('/grades', (req, res) => {
    const { student_id, subject_id, grade, grade_type } = req.body;
    
    try {
        const stmt = db.prepare('INSERT INTO grades (student_id, subject_id, grade, grade_type) VALUES (?, ?, ?, ?)');
        stmt.run(student_id, subject_id, grade, grade_type);
        res.redirect('/grades');
    } catch (err) {
        console.error(err);
        res.status(500).send('Ошибка при добавлении оценки');
    }
});

// API endpoints for statistics
app.get('/api/stats', (req, res) => {
    try {
        const stats = {
            students: db.prepare('SELECT COUNT(*) as count FROM students').get().count,
            teachers: db.prepare('SELECT COUNT(*) as count FROM teachers').get().count,
            subjects: db.prepare('SELECT COUNT(*) as count FROM subjects').get().count,
            grades: db.prepare('SELECT COUNT(*) as count FROM grades').get().count
        };
        res.json(stats);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка получения статистики' });
    }
});

console.log('🔄 Запуск сервера...');
app.listen(PORT, () => {
    console.log(`🚀 Полная система деканата запущена на порту ${PORT}`);
    console.log(`📊 Доступна по адресу: http://localhost:${PORT}`);
    console.log(`👨‍💻 Разработчик: Abdullayev Ilxomjon Baxtiyorovich`);
    console.log('');
    console.log('📋 Доступные страницы:');
    console.log(`  • Главная: http://localhost:${PORT}/`);
    console.log(`  • Студенты: http://localhost:${PORT}/students`);
    console.log(`  • Преподаватели: http://localhost:${PORT}/teachers`);
    console.log(`  • Предметы: http://localhost:${PORT}/subjects`);
    console.log(`  • Оценки: http://localhost:${PORT}/grades`);
    console.log(`  • API статистика: http://localhost:${PORT}/api/stats`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    try {
        db.close();
        console.log('🔒 Соединение с базой данных закрыто');
        process.exit(0);
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
});