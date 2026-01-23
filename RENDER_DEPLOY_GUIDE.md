# Руководство по деплою на Render.com

## Исправленные проблемы

### 1. Миграция с better-sqlite3 на sqlite3
- Заменили `better-sqlite3` на `sqlite3` во всех файлах
- Исправили синхронные методы на асинхронные в `server.js`
- Обновили `create-tables.js` и `init-data.js` для работы с sqlite3

### 2. Обновленные скрипты в package.json
```json
{
  "scripts": {
    "start": "node server.js",
    "build": "node create-tables.js && node init-data.js",
    "postinstall": "node create-tables.js"
  }
}
```

### 3. Конфигурация Render.com
Создан файл `render.yaml`:
```yaml
services:
  - type: web
    name: dekanat-system
    env: node
    plan: free
    buildCommand: npm install && npm run build
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
```

### 4. Обновленный .gitignore
```
node_modules/
*.log
.env
.DS_Store
*.db
.sqlite
```

### 5. Версия Node.js
Создан файл `.nvmrc` с версией Node.js 18

## Инструкции по деплою

1. **Подготовка репозитория:**
   - Убедитесь, что все изменения зафиксированы в git
   - Отправьте изменения на GitHub: `git push origin main`

2. **Настройка на Render.com:**
   - Войдите в панель управления Render.com
   - Создайте новый Web Service
   - Подключите ваш GitHub репозиторий
   - Render автоматически обнаружит `render.yaml` и применит настройки

3. **Переменные окружения:**
   - `NODE_ENV=production` (уже настроено в render.yaml)
   - `PORT` будет автоматически установлен Render.com

4. **Команды сборки и запуска:**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`

## Что было исправлено

### Проблемы с базой данных:
- ✅ Убрана зависимость от better-sqlite3
- ✅ Все операции с БД переведены на асинхронные
- ✅ Добавлена проверка существования данных при инициализации

### Проблемы с конфигурацией:
- ✅ Правильные скрипты сборки и запуска
- ✅ Конфигурация для Render.com
- ✅ Исключение файлов БД из git

### Совместимость:
- ✅ Использование только sqlite3 (совместимо с Render.com)
- ✅ Асинхронные операции для лучшей производительности
- ✅ Правильная обработка ошибок

## Проверка работы

После деплоя приложение будет доступно по адресу, предоставленному Render.com.
Основные маршруты:
- `/` - главная страница
- `/students` - управление студентами
- `/teachers` - управление преподавателями
- `/subjects` - управление предметами
- `/grades` - управление оценками

## Разработчик
Abdullayev Ilxomjon Baxtiyorovich