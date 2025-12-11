// Основной JavaScript для системы деканата
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех компонентов
    initializeApp();
});

function initializeApp() {
    // Анимации при загрузке
    animateOnLoad();
    
    // Инициализация tooltips
    initializeTooltips();
    
    // Обработчики форм
    initializeForms();
    
    // Поиск в реальном времени
    initializeSearch();
    
    // Уведомления
    initializeNotifications();
}

// Анимации при загрузке страницы
function animateOnLoad() {
    const cards = document.querySelectorAll('.card, .stat-card, .action-card, .feature-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Инициализация tooltips Bootstrap
function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Обработчики форм
function initializeForms() {
    // Валидация форм Bootstrap
    const forms = document.querySelectorAll('.needs-validation');
    
    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
                
                // Показать первое поле с ошибкой
                const firstInvalid = form.querySelector(':invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
            
            form.classList.add('was-validated');
        }, false);
    });
    
    // Автоматическое удаление класса was-validated при изменении поля
    const inputs = document.querySelectorAll('.form-control, .form-select');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.form && this.form.classList.contains('was-validated')) {
                if (this.checkValidity()) {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                } else {
                    this.classList.remove('is-valid');
                    this.classList.add('is-invalid');
                }
            }
        });
    });
}

// Поиск в реальном времени
function initializeSearch() {
    const searchInputs = document.querySelectorAll('[id*="search"], [placeholder*="Поиск"]');
    
    searchInputs.forEach(input => {
        let searchTimeout;
        
        input.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            const searchTerm = this.value.toLowerCase().trim();
            
            searchTimeout = setTimeout(() => {
                performSearch(searchTerm, this);
            }, 300);
        });
    });
}

function performSearch(searchTerm, inputElement) {
    const table = inputElement.closest('.card').querySelector('table tbody');
    if (!table) return;
    
    const rows = table.querySelectorAll('tr');
    let visibleCount = 0;
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const isVisible = searchTerm === '' || text.includes(searchTerm);
        
        row.style.display = isVisible ? '' : 'none';
        if (isVisible) visibleCount++;
        
        // Анимация появления/исчезновения
        if (isVisible) {
            row.style.animation = 'fadeInUp 0.3s ease';
        }
    });
    
    // Показать сообщение если ничего не найдено
    showSearchResults(table, visibleCount, searchTerm);
}

function showSearchResults(table, count, searchTerm) {
    // Удалить предыдущее сообщение
    const existingMessage = table.parentElement.querySelector('.search-no-results');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    if (count === 0 && searchTerm !== '') {
        const noResultsMessage = document.createElement('div');
        noResultsMessage.className = 'search-no-results text-center py-4';
        noResultsMessage.innerHTML = `
            <i class="fas fa-search text-muted" style="font-size: 2rem;"></i>
            <h5 class="text-muted mt-2">Ничего не найдено</h5>
            <p class="text-muted">По запросу "${searchTerm}" результатов не найдено</p>
        `;
        
        table.parentElement.appendChild(noResultsMessage);
    }
}

// Система уведомлений
function initializeNotifications() {
    // Показать уведомление об успешном действии
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success')) {
        showNotification('Операция выполнена успешно!', 'success');
    }
    
    if (urlParams.get('error')) {
        showNotification('Произошла ошибка при выполнении операции', 'error');
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Автоматически скрыть через 5 секунд
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Утилиты для работы с формами
function resetForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.reset();
        form.classList.remove('was-validated');
        
        // Удалить все классы валидации
        const inputs = form.querySelectorAll('.form-control, .form-select');
        inputs.forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
    }
}

// Подтверждение удаления
function confirmDelete(itemName, callback) {
    const result = confirm(`Вы уверены, что хотите удалить "${itemName}"?\n\nЭто действие нельзя отменить.`);
    if (result && typeof callback === 'function') {
        callback();
    }
    return result;
}

// Загрузка данных с индикатором
function loadWithIndicator(element, loadFunction) {
    if (!element) return;
    
    element.classList.add('loading');
    
    const originalContent = element.innerHTML;
    element.innerHTML = `
        <div class="d-flex justify-content-center align-items-center py-3">
            <div class="spinner-border spinner-border-sm me-2" role="status"></div>
            Загрузка...
        </div>
    `;
    
    Promise.resolve(loadFunction())
        .then(result => {
            element.innerHTML = result || originalContent;
        })
        .catch(error => {
            console.error('Ошибка загрузки:', error);
            element.innerHTML = `
                <div class="alert alert-danger">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    Ошибка загрузки данных
                </div>
            `;
        })
        .finally(() => {
            element.classList.remove('loading');
        });
}

// Форматирование даты
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Экспорт функций для глобального использования
window.DekanatApp = {
    showNotification,
    resetForm,
    confirmDelete,
    loadWithIndicator,
    formatDate
};