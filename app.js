// DOM Elements - Screens
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const leaderboardScreen = document.getElementById('leaderboard-screen');
const domainScreen = document.getElementById('domain-screen');
const categoryScreen = document.getElementById('category-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

// DOM Elements - Login & Dashboard
const themeToggle = document.getElementById('theme-toggle');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const emailInput = document.getElementById('email');
const authBtn = document.getElementById('auth-btn');
const logoutBtn = document.getElementById('logout-btn');
const dashName = document.getElementById('dash-name');
const dashEmail = document.getElementById('dash-email');
const dashCoins = document.getElementById('dash-coins');
const dashTrend = document.getElementById('dash-trend');
const dashAccuracy = document.getElementById('dash-accuracy');
const dashQuizzesTaken = document.getElementById('dash-quizzes-taken');
const dashRankIcon = document.getElementById('dash-rank-icon');
const dashRankTitle = document.getElementById('dash-rank-title');
const activityList = document.getElementById('activity-list');
const startQuizBtn = document.getElementById('start-quiz-btn');
const viewLeaderboardBtn = document.getElementById('view-leaderboard-btn');

// DOM Elements - Leaderboard & Domains
const leaderboardList = document.getElementById('leaderboard-list');
const techDomainBtn = document.getElementById('tech-domain-btn');
const industryDomainBtn = document.getElementById('industry-domain-btn');
const aptitudeDomainBtn = document.getElementById('aptitude-domain-btn');
const verbalDomainBtn = document.getElementById('verbal-domain-btn');
const hrDomainBtn = document.getElementById('hr-domain-btn');
const categoriesContainer = document.getElementById('categories-container');

// DOM Elements - Quiz
const currentCategoryEl = document.getElementById('current-category');
const quizCurrentCoins = document.getElementById('quiz-current-coins');
const timeLeftEl = document.getElementById('time-left');
const progressBar = document.getElementById('progress-bar');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');

// DOM Elements - Results
const finalScoreEl = document.getElementById('final-score');
const totalQuestionsEl = document.getElementById('total-questions');
const coinsEarnedEl = document.getElementById('coins-earned');
const resultsContainer = document.getElementById('results-container');

// Navigation Buttons
document.getElementById('back-to-dash-btn-1').addEventListener('click', () => showScreen(dashboardScreen));
document.getElementById('back-to-dash-btn-2').addEventListener('click', () => showScreen(dashboardScreen));
document.getElementById('back-to-dash-btn-3').addEventListener('click', () => showScreen(dashboardScreen));
document.getElementById('back-to-domains-btn').addEventListener('click', () => showScreen(domainScreen));

// State Variables
let currentUser = null;
let db = JSON.parse(localStorage.getItem('techquiz_db')) || {};
let currentDomainData = null;
let currentCategory = '';
let questions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let sessionCoins = 0;

let timerInterval;
const TIME_PER_QUESTION = 15;
const COINS_CORRECT = 10;
const COINS_WRONG = -5;

// Save Database
function saveDB() {
    localStorage.setItem('techquiz_db', JSON.stringify(db));
}

// Navigation Functions
function showScreen(screenEl) {
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        setTimeout(() => s.classList.add('hidden'), 500);
    });
    screenEl.classList.remove('hidden');
    setTimeout(() => screenEl.classList.add('active'), 10);
    
    // Auto-update dashboard if showing it
    if(screenEl === dashboardScreen) updateDashboard();
}

// Theme Toggle
let isLightMode = false;
themeToggle.addEventListener('click', () => {
    isLightMode = !isLightMode;
    if (isLightMode) {
        document.body.classList.add('light-mode');
        themeToggle.textContent = '🌙 Dark Mode';
    } else {
        document.body.classList.remove('light-mode');
        themeToggle.textContent = '☀️ Light Mode';
    }
});

// Unified Auth (Login / Register)
authBtn.addEventListener('click', () => {
    const name = usernameInput.value.trim();
    const pass = passwordInput.value.trim();
    const email = emailInput.value.trim();
    
    if (name.length < 2 || pass.length < 2) {
        alert('Please enter a valid username and password (at least 2 characters).');
        return;
    }
    
    if (db[name]) {
        // User exists -> Login
        if (db[name].password !== pass) {
            alert('Incorrect password for this username!');
            return;
        }
    } else {
        // New User -> Register
        if (!email.includes('@')) {
            alert('As a new user, please provide a valid email address to register.');
            return;
        }
        db[name] = {
            email: email,
            password: pass,
            coins: 0,
            history: []
        };
        saveDB();
        alert('Registration successful! Welcome to TechQuiz, ' + name + '!');
    }
    
    currentUser = name;
    updateDashboard();
    showScreen(dashboardScreen);
});

// Logout
logoutBtn.addEventListener('click', () => {
    currentUser = null;
    usernameInput.value = '';
    passwordInput.value = '';
    emailInput.value = '';
    showScreen(loginScreen);
});

// Update Dashboard
function updateDashboard() {
    if (!currentUser || !db[currentUser]) return;
    
    const user = db[currentUser];
    dashName.textContent = currentUser;
    dashEmail.textContent = user.email || 'No email provided';
    dashCoins.textContent = user.coins;
    
    // Rank logic
    if (user.coins < 50) {
        dashRankIcon.textContent = '🌱';
        dashRankTitle.textContent = 'Fresher';
    } else if (user.coins < 150) {
        dashRankIcon.textContent = '⭐';
        dashRankTitle.textContent = 'Junior';
    } else if (user.coins < 300) {
        dashRankIcon.textContent = '🔥';
        dashRankTitle.textContent = 'Senior';
    } else {
        dashRankIcon.textContent = '👑';
        dashRankTitle.textContent = 'Expert';
    }

    // Accuracy logic
    dashQuizzesTaken.textContent = user.history.length;
    if (user.history.length === 0) {
        dashAccuracy.textContent = '0%';
        dashTrend.textContent = '➖';
    } else {
        let totalS = 0;
        let totalP = 0;
        user.history.forEach(h => {
            totalS += h.score;
            totalP += h.total;
        });
        dashAccuracy.textContent = `${Math.round((totalS / totalP) * 100)}%`;
        
        // Trend
        if (user.history.length > 1) {
            const last = user.history[0].scoreRatio;
            const prev = user.history[1].scoreRatio;
            if (last > prev) dashTrend.textContent = '📈';
            else if (last < prev) dashTrend.textContent = '📉';
            else dashTrend.textContent = '➖';
        } else {
            dashTrend.textContent = '➖';
        }
    }
    
    // Render History
    activityList.innerHTML = '';
    if (user.history.length === 0) {
        activityList.innerHTML = '<p style="opacity:0.6; padding: 15px;">No quizzes taken yet.</p>';
    } else {
        user.history.forEach(item => {
            const el = document.createElement('div');
            el.className = 'activity-item';
            const date = new Date(item.date).toLocaleDateString();
            const coinClass = item.coinsEarned >= 0 ? 'positive' : 'negative';
            const coinSign = item.coinsEarned >= 0 ? '+' : '';
            el.innerHTML = `
                <span>${date}</span>
                <span><b>${item.category}</b></span>
                <span>${item.score}/${item.total}</span>
                <span class="activity-coins ${coinClass}">${coinSign}${item.coinsEarned}</span>
            `;
            activityList.appendChild(el);
        });
    }
}

// Start Quiz Button
startQuizBtn.addEventListener('click', () => {
    showScreen(domainScreen);
});

// View Leaderboard
viewLeaderboardBtn.addEventListener('click', () => {
    renderLeaderboard();
    showScreen(leaderboardScreen);
});

function renderLeaderboard() {
    leaderboardList.innerHTML = '';
    const users = Object.keys(db).map(name => ({
        name: name,
        coins: db[name].coins
    })).sort((a, b) => b.coins - a.coins);
    
    if (users.length === 0) {
        leaderboardList.innerHTML = '<p style="padding:20px;">No players yet!</p>';
        return;
    }
    
    users.forEach((u, index) => {
        const rank = index + 1;
        let rankClass = '';
        if(rank === 1) rankClass = 'rank-1';
        if(rank === 2) rankClass = 'rank-2';
        if(rank === 3) rankClass = 'rank-3';
        
        const el = document.createElement('div');
        el.className = `lb-item ${rankClass}`;
        el.innerHTML = `
            <span class="lb-rank">#${rank}</span>
            <span>${u.name} ${currentUser === u.name ? '(You)' : ''}</span>
            <span class="lb-coins">${u.coins}</span>
        `;
        leaderboardList.appendChild(el);
    });
}

// Domain Selection
techDomainBtn.addEventListener('click', () => {
    currentDomainData = techDomains;
    renderCategories();
    showScreen(categoryScreen);
});

industryDomainBtn.addEventListener('click', () => {
    currentDomainData = industryDomains;
    renderCategories();
    showScreen(categoryScreen);
});

aptitudeDomainBtn.addEventListener('click', () => {
    currentDomainData = aptitudeDomains;
    renderCategories();
    showScreen(categoryScreen);
});

verbalDomainBtn.addEventListener('click', () => {
    currentDomainData = verbalDomains;
    renderCategories();
    showScreen(categoryScreen);
});

hrDomainBtn.addEventListener('click', () => {
    currentDomainData = hrDomains;
    renderCategories();
    showScreen(categoryScreen);
});

// Render Categories
function renderCategories() {
    categoriesContainer.innerHTML = '';
    const categories = Object.keys(currentDomainData);
    
    categories.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
            <div class="category-icon">${categoryIcons[cat] || '📚'}</div>
            <h3>${cat}</h3>
        `;
        card.addEventListener('click', () => startQuiz(cat));
        categoriesContainer.appendChild(card);
    });
}

// Start Quiz
function startQuiz(category) {
    currentCategory = category;
    questions = [...currentDomainData[category]];
    
    // Shuffle and pick max 10 questions to keep it quick
    questions = questions.sort(() => 0.5 - Math.random()).slice(0, 10);
    
    currentQuestionIndex = 0;
    userAnswers = [];
    score = 0;
    sessionCoins = 0;
    
    currentCategoryEl.textContent = category;
    totalQuestionsEl.textContent = questions.length;
    quizCurrentCoins.textContent = db[currentUser].coins;
    
    showScreen(quizScreen);
    loadQuestion();
}

// Load Question
function loadQuestion() {
    clearInterval(timerInterval);
    
    document.querySelector('.timer-circle').style.borderColor = 'var(--secondary)';
    document.querySelector('.timer-circle').style.color = 'var(--secondary)';
    
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    optionsContainer.innerHTML = '';
    question.options.forEach((opt, index) => {
        const optDiv = document.createElement('div');
        optDiv.className = 'option';
        optDiv.textContent = opt;
        
        optDiv.addEventListener('click', () => selectOption(index, optDiv));
        optionsContainer.appendChild(optDiv);
    });
    
    startTimer();
}

function startTimer() {
    let timeLeft = TIME_PER_QUESTION;
    timeLeftEl.textContent = timeLeft;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftEl.textContent = timeLeft;
        
        if (timeLeft <= 5) {
            document.querySelector('.timer-circle').style.borderColor = 'var(--danger)';
            document.querySelector('.timer-circle').style.color = 'var(--danger)';
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function selectOption(selectedIndex, optElement) {
    clearInterval(timerInterval);
    
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    optElement.classList.add('selected');
    document.querySelectorAll('.option').forEach(opt => opt.style.pointerEvents = 'none');
    
    userAnswers.push(selectedIndex);
    if (selectedIndex === questions[currentQuestionIndex].correct) {
        score++;
        sessionCoins += COINS_CORRECT;
        db[currentUser].coins += COINS_CORRECT;
    } else {
        sessionCoins += COINS_WRONG;
        db[currentUser].coins += COINS_WRONG;
    }
    
    quizCurrentCoins.textContent = db[currentUser].coins;
    
    setTimeout(() => { nextQuestion(); }, 600);
}

function handleTimeUp() {
    document.querySelectorAll('.option').forEach(opt => opt.style.pointerEvents = 'none');
    userAnswers.push(-1);
    
    sessionCoins += COINS_WRONG;
    db[currentUser].coins += COINS_WRONG;
    quizCurrentCoins.textContent = db[currentUser].coins;
    
    setTimeout(() => { nextQuestion(); }, 500);
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        progressBar.style.width = '100%';
        finishQuiz();
    }
}

function finishQuiz() {
    // Save to history
    const historyItem = {
        date: new Date().toISOString(),
        category: currentCategory,
        score: score,
        total: questions.length,
        scoreRatio: score / questions.length,
        coinsEarned: sessionCoins
    };
    
    db[currentUser].history.unshift(historyItem); // Add to beginning
    if(db[currentUser].history.length > 20) db[currentUser].history.pop(); // Keep last 20
    saveDB();
    
    showResults();
}

function showResults() {
    finalScoreEl.textContent = score;
    coinsEarnedEl.textContent = (sessionCoins >= 0 ? '+' : '') + sessionCoins;
    if(sessionCoins < 0) coinsEarnedEl.style.color = 'var(--danger)';
    else coinsEarnedEl.style.color = 'var(--success)';
    
    resultsContainer.innerHTML = '';
    
    questions.forEach((q, qIndex) => {
        const userAnswerIndex = userAnswers[qIndex];
        const isCorrect = userAnswerIndex === q.correct;
        
        const resultItem = document.createElement('div');
        resultItem.className = `result-item ${isCorrect ? 'correct-item' : 'wrong-item'}`;
        
        let optionsHTML = '';
        
        q.options.forEach((opt, optIndex) => {
            let optClass = 'result-option';
            
            if (optIndex === userAnswerIndex) {
                if (isCorrect) optClass += ' user-correct';
                else optClass += ' user-wrong';
            } else if (optIndex === q.correct && !isCorrect) {
                optClass += ' actual-correct';
            }
            
            optionsHTML += `<div class="${optClass}">${opt}</div>`;
        });
        
        resultItem.innerHTML = `
            <div class="result-question">${qIndex + 1}. ${q.question}</div>
            <div class="result-options">
                ${userAnswerIndex === -1 ? '<div style="color:var(--danger); margin-bottom:10px; font-weight:bold;">Time Out - Not Answered (-5 coins)</div>' : ''}
                ${optionsHTML}
            </div>
        `;
        
        resultsContainer.appendChild(resultItem);
    });
    
    showScreen(resultsScreen);
}
