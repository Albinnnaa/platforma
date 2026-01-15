// Мобильное меню
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (mainNav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Закрытие меню при клике на ссылку
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    });
});

// Симулятор пожара
const actionButtons = document.querySelectorAll('.action-btn');
const feedback = document.getElementById('feedback');
const resetSimulatorBtn = document.getElementById('resetSimulator');

actionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const isCorrect = this.getAttribute('data-correct') === 'true';
        
        // Сбрасываем все кнопки
        actionButtons.forEach(btn => {
            btn.classList.remove('correct', 'incorrect');
        });
        
        // Подсвечиваем выбранную кнопку
        if (isCorrect) {
            this.classList.add('correct');
            feedback.innerHTML = '<p><i class="fas fa-check-circle" style="color: #27ae60;"></i> Правильно! Это безопасное действие в данной ситуации.</p>';
            feedback.style.backgroundColor = 'rgba(39, 174, 96, 0.2)';
        } else {
            this.classList.add('incorrect');
            feedback.innerHTML = '<p><i class="fas fa-exclamation-circle" style="color: #e74c3c;"></i> Опасно! Это действие может усугубить ситуацию.</p>';
            feedback.style.backgroundColor = 'rgba(231, 76, 60, 0.2)';
        }
    });
});

resetSimulatorBtn.addEventListener('click', () => {
    actionButtons.forEach(btn => {
        btn.classList.remove('correct', 'incorrect');
    });
    feedback.innerHTML = '<p>Выберите правильные действия в данной ситуации</p>';
    feedback.style.backgroundColor = '#f9f9f9';
});

// Тест знаний
const quizData = [
    {
        question: "Что нужно сделать в первую очередь при обнаружении пожара?",
        options: [
            "Начать тушить пожар самостоятельно",
            "Позвонить по номеру 101 или 112",
            "Собрать ценные вещи",
            "Спрятаться в ванной комнате"
        ],
        correct: 1
    },
    {
        question: "Как правильно покидать задымленное помещение?",
        options: [
            "Бежать как можно быстрее",
            "Передвигаться ползком или пригнувшись",
            "Идти обычным шагом",
            "Прыгать из окна, если на первом этаже"
        ],
        correct: 1
    },
    {
        question: "Что нельзя делать при пожаре в многоквартирном доме?",
        options: [
            "Пользоваться лифтом",
            "Закрывать двери, уходя из квартиры",
            "Спускаться по лестнице",
            "Предупредить соседей"
        ],
        correct: 0
    },
    {
        question: "Как проверить, горячая ли дверь, за которой возможен пожар?",
        options: [
            "Открыть дверь и посмотреть",
            "Прикоснуться к ней тыльной стороной ладони",
            "Полить дверь водой",
            "Приложить к ней ухо"
        ],
        correct: 1
    },
    {
        question: "Что делать, если загорелась одежда на человеке?",
        options: [
            "Бежать за помощью",
            "Накрыть человека плотной тканью (одеялом, курткой)",
            "Полить человека водой",
            "Сбивать пламя руками"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionSpan = document.getElementById('currentQuestion');
const progressFill = document.getElementById('progressFill');
const quizResult = document.getElementById('quizResult');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function loadQuestion() {
    const question = quizData[currentQuestion];
    questionText.textContent = question.question;
    currentQuestionSpan.textContent = currentQuestion + 1;
    
    // Обновляем прогресс-бар
    progressFill.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
    
    // Очищаем контейнер с вариантами ответов
    optionsContainer.innerHTML = '';
    
    // Добавляем варианты ответов
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('quiz-option');
        optionElement.innerHTML = `
            <span>${String.fromCharCode(65 + index)}. ${option}</span>
        `;
        
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Обновляем состояние кнопок
    prevBtn.disabled = currentQuestion === 0;
    
    if (currentQuestion === quizData.length - 1) {
        nextBtn.textContent = 'Завершить тест';
    } else {
        nextBtn.textContent = 'Следующий вопрос';
    }
    
    // Сбрасываем выделение выбранного ответа
    quizResult.innerHTML = '<p>Выберите один из вариантов ответа</p>';
    quizResult.style.backgroundColor = '#f9f9f9';
    
    // Сбрасываем выделение вариантов ответов
    selectedOption = null;
}

function selectOption(index) {
    // Убираем выделение со всех вариантов
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Добавляем выделение выбранному варианту
    document.querySelectorAll('.quiz-option')[index].classList.add('selected');
    selectedOption = index;
    
    // Проверяем ответ
    const isCorrect = index === quizData[currentQuestion].correct;
    
    if (isCorrect) {
        quizResult.innerHTML = '<p><i class="fas fa-check-circle" style="color: #27ae60;"></i> Правильный ответ!</p>';
        quizResult.style.backgroundColor = 'rgba(39, 174, 96, 0.2)';
    } else {
        quizResult.innerHTML = '<p><i class="fas fa-times-circle" style="color: #e74c3c;"></i> Неправильно. Попробуйте еще раз.</p>';
        quizResult.style.backgroundColor = 'rgba(231, 76, 60, 0.2)';
    }
}

function showResults() {
    // Здесь можно добавить подсчет очков
    let correctAnswers = 0;
    
    // Показываем результаты теста
    quizResult.innerHTML = `
        <div style="text-align: center;">
            <h3>Тест завершен!</h3>
            <p>Вы ответили правильно на ${score} из ${quizData.length} вопросов</p>
            ${score === quizData.length ? 
                '<p><i class="fas fa-trophy" style="color: #f39c12; font-size: 2rem;"></i><br>Отличный результат! Вы хорошо знаете правила пожарной безопасности.</p>' :
                score >= quizData.length / 2 ?
                '<p>Хороший результат, но есть что повторить.</p>' :
                '<p>Рекомендуем изучить правила пожарной безопасности еще раз.</p>'
            }
            <button class="btn" onclick="restartQuiz()" style="margin-top: 1rem;">Пройти тест снова</button>
        </div>
    `;
    quizResult.style.backgroundColor = 'rgba(52, 152, 219, 0.2)';
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

prevBtn.addEventListener('click', () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
});

// Подписка на рассылку
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // Здесь обычно отправка на сервер
        alert(`Спасибо за подписку! На адрес ${email} будут приходить полезные советы по пожарной безопасности.`);
        this.reset();
    });
}

// Загружаем первый вопрос при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    loadQuestion();
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});