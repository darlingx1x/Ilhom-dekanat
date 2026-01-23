console.log('🚀 Запуск системы деканата...');

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');

console.log('✅ Модули загружены');

const app = express();
const PORT = process.env.PORT || 3000;

console.log('🔄 Подключение к базе данных...');
const db = new sqlite3.Database('./dekanat.db', (err) => {
    if (err) {
        console.error('❌ Ошибка подключения к базе данных:', err.message);
        process.exit(1);
    }
    console.log('✅ Подключение к SQLite базе данных успешно');
});

// Middleware
console.log('🔄 Настройка middleware...');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(methodOverride('_method'));

console.log('🔄 Настройка маршрутов...');

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

// Students routes
app.get('/students', (req, res) => {
    db.all('SELECT * FROM students ORDER BY full_name', (err, students) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка базы данных');
        }
        res.render('students/index', { students });
    });
});

app.get('/students/new', (req, res) => {
    res.render('students/new');
});

app.post('/students', (req, res) => {
    const { full_name, student_id, group_name, course, email, phone } = req.body;
    
    db.run('INSERT INTO students (full_name, student_id, group_name, course, email, phone) VALUES (?, ?, ?, ?, ?, ?)', 
        [full_name, student_id, group_name, course, email, phone], 
        function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Ошибка при добавлении студента');
            }
            res.redirect('/students');
        });
});
app.get('/students/:id/edit', (req, res) => {
    db.get('SELECT * FROM students WHERE id = ?', [req.params.id], (err, student) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка базы данных');
        }
        if (!student) {
            return res.status(404).send('Студент не найден');
        }
        res.render('students/edit', { student });
    });
});

app.put('/students/:id', (req, res) => {
    const { full_name, student_id, group_name, course, email, phone } = req.body;
    
    db.run('UPDATE students SET full_name = ?, student_id = ?, group_name = ?, course = ?, email = ?, phone = ? WHERE id = ?',
        [full_name, student_id, group_name, course, email, phone, req.params.id],
        function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Ошибка при обновлении студента');
            }
            res.redirect('/students');
        });
});

app.delete('/students/:id', (req, res) => {
    db.run('DELETE FROM students WHERE id = ?', [req.params.id], function(err) {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка при удалении студента');
        }
        res.redirect('/students');
    });
});

// Teachers routes
app.get('/teachers', (req, res) => {
    db.all('SELECT * FROM teachers ORDER BY full_name', (err, teachers) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка базы данных');
        }
        res.render('teachers/index', { teachers });
    });
});

app.get('/teachers/new', (req, res) => {
    res.render('teachers/new');
});

app.post('/teachers', (req, res) => {
    const { full_name, department, position, email, phone } = req.body;
    
    db.run('INSERT INTO teachers (full_name, department, position, email, phone) VALUES (?, ?, ?, ?, ?)',
        [full_name, department, position, email, phone],
        function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Ошибка при добавлении преподавателя');
            }
            res.redirect('/teachers');
        });
});

// Subjects routes
app.get('/subjects', (req, res) => {
    db.all(`
        SELECT s.*, t.full_name as teacher_name 
        FROM subjects s 
        LEFT JOIN teachers t ON s.teacher_id = t.id 
        ORDER BY s.name
    `, (err, subjects) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка базы данных');
        }
        res.render('subjects/index', { subjects });
    });
});

app.get('/subjects/new', (req, res) => {
    db.all('SELECT * FROM teachers ORDER BY full_name', (err, teachers) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка базы данных');
        }
        res.render('subjects/new', { teachers });
    });
});

app.post('/subjects', (req, res) => {
    const { name, code, credits, teacher_id } = req.body;
    
    db.run('INSERT INTO subjects (name, code, credits, teacher_id) VALUES (?, ?, ?, ?)',
        [name, code, credits, teacher_id || null],
        function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Ошибка при добавлении предмета');
            }
            res.redirect('/subjects');
        });
});

// Grades routes
app.get('/grades', (req, res) => {
    db.all(`
        SELECT g.*, s.full_name as student_name, s.student_id, sub.name as subject_name
        FROM grades g
        JOIN students s ON g.student_id = s.id
        JOIN subjects sub ON g.subject_id = sub.id
        ORDER BY g.date_recorded DESC
    `, (err, grades) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка базы данных');
        }
        res.render('grades/index', { grades });
    });
});

app.get('/grades/new', (req, res) => {
    db.all('SELECT * FROM students ORDER BY full_name', (err, students) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Ошибка базы данных');
        }
        db.all('SELECT * FROM subjects ORDER BY name', (err, subjects) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Ошибка базы данных');
            }
            res.render('grades/new', { students, subjects });
        });
    });
});

app.post('/grades', (req, res) => {
    const { student_id, subject_id, grade, grade_type } = req.body;
    
    db.run('INSERT INTO grades (student_id, subject_id, grade, grade_type) VALUES (?, ?, ?, ?)',
        [student_id, subject_id, grade, grade_type],
        function(err) {
            if (err) {
                console.error(err);
                return res.status(500).send('Ошибка при добавлении оценки');
            }
            res.redirect('/grades');
        });
});

// API endpoints for statistics
app.get('/api/stats', (req, res) => {
    const stats = {};
    
    db.get('SELECT COUNT(*) as count FROM students', (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Ошибка получения статистики' });
        }
        stats.students = result.count;
        
        db.get('SELECT COUNT(*) as count FROM teachers', (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 'Ошибка получения статистики' });
            }
            stats.teachers = result.count;
            
            db.get('SELECT COUNT(*) as count FROM subjects', (err, result) => {
                if (err) {
                    console.error(err);
                    return res.status(500).json({ error: 'Ошибка получения статистики' });
                }
                stats.subjects = result.count;
                
                db.get('SELECT COUNT(*) as count FROM grades', (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).json({ error: 'Ошибка получения статистики' });
                    }
                    stats.grades = result.count;
                    res.json(stats);
                });
            });
        });
    });
});

console.log('🔄 Запуск сервера...');
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`📊 Система деканата доступна по адресу: http://localhost:${PORT}`);
    console.log(`👨‍🎓 Разработчик: Abdullayev Ilxomjon Baxtiyorovich`);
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