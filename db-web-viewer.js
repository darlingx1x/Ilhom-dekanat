const express = require('express');
const Database = require('better-sqlite3');

const app = express();
const PORT = 3002;
const db = new Database('./dekanat.db');

app.get('/', (req, res) => {
    try {
        // Получаем все данные из всех таблиц
        const students = db.prepare('SELECT * FROM students ORDER BY id').all();
        const teachers = db.prepare('SELECT * FROM teachers ORDER BY id').all();
        const subjects = db.prepare(`
            SELECT s.*, t.full_name as teacher_name 
            FROM subjects s 
            LEFT JOIN teachers t ON s.teacher_id = t.id 
            ORDER BY s.id
        `).all();
        const grades = db.prepare(`
            SELECT g.*, s.full_name as student_name, s.student_id, sub.name as subject_name
            FROM grades g
            JOIN students s ON g.student_id = s.id
            JOIN subjects sub ON g.subject_id = sub.id
            ORDER BY g.id
        `).all();

        const stats = {
            students: students.length,
            teachers: teachers.length,
            subjects: subjects.length,
            grades: grades.length
        };

        res.send(`
            <!DOCTYPE html>
            <html lang="ru">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>База данных dekanat.db - Просмотр</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
                <style>
                    body { background: #f8f9fa; }
                    .table-container { background: white; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); margin-bottom: 30px; }
                    .table th { background: #e9ecef; }
                    .badge-custom { font-size: 0.9em; }
                </style>
            </head>
            <body>
                <div class="container py-4">
                    <div class="text-center mb-4">
                        <h1 class="display-4">🗄️ База данных dekanat.db</h1>
                        <p class="lead">Полный просмотр всех таблиц и данных</p>
                        <p class="text-muted">Разработчик: <strong>Abdullayev Ilxomjon Baxtiyorovich</strong></p>
                    </div>

                    <!-- Статистика -->
                    <div class="row mb-4">
                        <div class="col-md-3">
                            <div class="card text-center">
                                <div class="card-body">
                                    <h2 class="text-primary">${stats.students}</h2>
                                    <p class="card-text">👨‍🎓 Студентов</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="card text-center">
                                <div class="card-body">
                                    <h2 class="text-success">${stats.teachers}</h2>
                                    <p class="card-text">👨‍🏫 Преподавателей</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="card text-center">
                                <div class="card-body">
                                    <h2 class="text-info">${stats.subjects}</h2>
                                    <p class="card-text">📚 Предметов</p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="card text-center">
                                <div class="card-body">
                                    <h2 class="text-warning">${stats.grades}</h2>
                                    <p class="card-text">📝 Оценок</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Таблица студентов -->
                    <div class="table-container p-4">
                        <h3 class="mb-3">👨‍🎓 Таблица STUDENTS</h3>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>ФИО</th>
                                        <th>№ студента</th>
                                        <th>Группа</th>
                                        <th>Курс</th>
                                        <th>Email</th>
                                        <th>Телефон</th>
                                        <th>Создан</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${students.map(s => `
                                        <tr>
                                            <td><span class="badge bg-primary">${s.id}</span></td>
                                            <td><strong>${s.full_name}</strong></td>
                                            <td><span class="badge bg-info">${s.student_id}</span></td>
                                            <td>${s.group_name}</td>
                                            <td><span class="badge bg-success">${s.course} курс</span></td>
                                            <td>${s.email || '—'}</td>
                                            <td>${s.phone || '—'}</td>
                                            <td><small>${new Date(s.created_at).toLocaleString('ru-RU')}</small></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Таблица преподавателей -->
                    <div class="table-container p-4">
                        <h3 class="mb-3">👨‍🏫 Таблица TEACHERS</h3>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>ФИО</th>
                                        <th>Кафедра</th>
                                        <th>Должность</th>
                                        <th>Email</th>
                                        <th>Телефон</th>
                                        <th>Создан</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${teachers.map(t => `
                                        <tr>
                                            <td><span class="badge bg-success">${t.id}</span></td>
                                            <td><strong>${t.full_name}</strong></td>
                                            <td><span class="badge bg-info">${t.department}</span></td>
                                            <td>${t.position}</td>
                                            <td>${t.email || '—'}</td>
                                            <td>${t.phone || '—'}</td>
                                            <td><small>${new Date(t.created_at).toLocaleString('ru-RU')}</small></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Таблица предметов -->
                    <div class="table-container p-4">
                        <h3 class="mb-3">📚 Таблица SUBJECTS</h3>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Название</th>
                                        <th>Код</th>
                                        <th>Кредиты</th>
                                        <th>Преподаватель</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${subjects.map(s => `
                                        <tr>
                                            <td><span class="badge bg-info">${s.id}</span></td>
                                            <td><strong>${s.name}</strong></td>
                                            <td><span class="badge bg-secondary">${s.code}</span></td>
                                            <td><span class="badge bg-warning text-dark">${s.credits} кредитов</span></td>
                                            <td>${s.teacher_name || '<span class="text-muted">Не назначен</span>'}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Таблица оценок -->
                    <div class="table-container p-4">
                        <h3 class="mb-3">📝 Таблица GRADES</h3>
                        <div class="table-responsive">
                            <table class="table table-hover">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Студент</th>
                                        <th>Предмет</th>
                                        <th>Оценка</th>
                                        <th>Тип</th>
                                        <th>Дата</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${grades.map(g => {
                                        let gradeClass = 'bg-secondary';
                                        if (g.grade >= 90) gradeClass = 'bg-success';
                                        else if (g.grade >= 80) gradeClass = 'bg-info';
                                        else if (g.grade >= 70) gradeClass = 'bg-warning text-dark';
                                        else if (g.grade >= 60) gradeClass = 'bg-danger';
                                        
                                        return `
                                            <tr>
                                                <td><span class="badge bg-warning text-dark">${g.id}</span></td>
                                                <td><strong>${g.student_name}</strong><br><small class="text-muted">${g.student_id}</small></td>
                                                <td>${g.subject_name}</td>
                                                <td><span class="badge ${gradeClass}">${g.grade}</span></td>
                                                <td><span class="badge bg-light text-dark">${g.grade_type}</span></td>
                                                <td><small>${new Date(g.date_recorded).toLocaleString('ru-RU')}</small></td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div class="text-center mt-4">
                        <p class="text-muted">
                            🔄 Обновляется в реальном времени | 
                            <a href="http://localhost:3001" target="_blank">Основная система</a> | 
                            <a href="javascript:location.reload()">Обновить данные</a>
                        </p>
                    </div>
                </div>
            </body>
            </html>
        `);
    } catch (error) {
        res.status(500).send(`Ошибка: ${error.message}`);
    }
});

app.listen(PORT, () => {
    console.log(`🔍 Просмотр БД запущен на http://localhost:${PORT}`);
    console.log(`👨‍💻 Разработчик: Abdullayev Ilxomjon Baxtiyorovich`);
});