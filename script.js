// 移动端导航切换
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// 滚动时导航栏效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 16px rgba(0, 0, 0, 0.08)';
    }
});

// ==================== 互动问答 ====================
const quizData = [
    {
        question: '放学时，一个陌生阿姨说认识你妈妈，要带你回家，你应该怎么做？',
        options: [
            { text: '开心地跟她走', correct: false },
            { text: '先给妈妈打电话确认', correct: true },
            { text: '跟她走，反正她认识妈妈', correct: false },
            { text: '收下她给的糖果再决定', correct: false }
        ],
        feedback: '正确！一定要先打电话给爸爸妈妈确认，或者找老师、保安帮忙。'
    },
    {
        question: '陌生人给你一块很好看的糖果，你应该怎么做？',
        options: [
            { text: '马上接过来吃掉', correct: false },
            { text: '看看好不好吃再决定', correct: false },
            { text: '礼貌地说"谢谢，我不要"', correct: true },
            { text: '拿回家问妈妈', correct: false }
        ],
        feedback: '正确！陌生人的食物不能要，要感谢并拒绝，然后离开。'
    },
    {
        question: '陌生叔叔说他的小狗不见了，请你帮忙一起找，你应该怎么做？',
        options: [
            { text: '热心地帮他找小狗', correct: false },
            { text: '让他去找警察叔叔帮忙', correct: true },
            { text: '跟他去偏僻的地方找', correct: false },
            { text: '打电话给朋友一起帮忙', correct: false }
        ],
        feedback: '正确！大人有困难会找大人帮忙，不会找小朋友。让他去找警察。'
    },
    {
        question: '一个人在家时，有人敲门说是快递员，你应该怎么做？',
        options: [
            { text: '马上开门拿快递', correct: false },
            { text: '从门缝看看是不是好人', correct: false },
            { text: '隔着门说"请放在门口"，不开门', correct: true },
            { text: '叫他等爸爸妈妈回来再来', correct: false }
        ],
        feedback: '正确！独自在家不要给陌生人开门，可以让对方把东西放门口。'
    },
    {
        question: '遇到陌生人想强行拉你走，你应该怎么做？',
        options: [
            { text: '大声喊叫"我不认识你"，跑向人多的地方', correct: true },
            { text: '哭着跟他走', correct: false },
            { text: '默默不说话', correct: false },
            { text: '跟他走到安静的地方再想办法', correct: false }
        ],
        feedback: '正确！要大声呼救，引起别人注意，跑向人多的地方寻求帮助。'
    }
];

let currentQuestion = 0;
let correctAnswers = 0;
let answered = false;

const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizFeedback = document.getElementById('quizFeedback');
const quizNext = document.getElementById('quizNext');
const currentQ = document.getElementById('currentQ');
const totalQ = document.getElementById('totalQ');
const progressBar = document.getElementById('progressBar');
const quizCard = document.querySelector('.quiz-card');
const quizResult = document.getElementById('quizResult');
const correctCount = document.getElementById('correctCount');
const totalCount = document.getElementById('totalCount');
const resultMessage = document.getElementById('resultMessage');
const restartQuiz = document.getElementById('restartQuiz');

totalQ.textContent = quizData.length;

function loadQuestion() {
    answered = false;
    const q = quizData[currentQuestion];
    quizQuestion.textContent = q.question;
    quizOptions.innerHTML = '';
    quizFeedback.className = 'quiz-feedback';
    quizFeedback.classList.remove('show');
    quizNext.style.display = 'none';

    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.innerHTML = `
            <span class="option-marker">${String.fromCharCode(65 + index)}</span>
            <span>${option.text}</span>
        `;
        btn.addEventListener('click', () => selectAnswer(btn, option.correct, index));
        quizOptions.appendChild(btn);
    });

    updateProgress();
}

function selectAnswer(btn, isCorrect, index) {
    if (answered) return;
    answered = true;

    const q = quizData[currentQuestion];
    const options = quizOptions.querySelectorAll('.quiz-option');

    options.forEach((opt, i) => {
        opt.classList.add('disabled');
        if (q.options[i].correct) {
            opt.classList.add('correct');
        }
    });

    if (isCorrect) {
        correctAnswers++;
        btn.classList.add('correct');
        quizFeedback.className = 'quiz-feedback correct show';
        quizFeedback.textContent = '🎉 ' + q.feedback;
    } else {
        btn.classList.add('wrong');
        quizFeedback.className = 'quiz-feedback wrong show';
        quizFeedback.textContent = '💡 ' + q.feedback;
    }

    quizNext.style.display = 'inline-flex';
}

function updateProgress() {
    currentQ.textContent = currentQuestion + 1;
    const progress = ((currentQuestion) / quizData.length) * 100;
    progressBar.style.width = progress + '%';
}

quizNext.addEventListener('click', () => {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizCard.style.display = 'none';
    quizResult.style.display = 'block';
    correctCount.textContent = correctAnswers;
    totalCount.textContent = quizData.length;

    const percentage = (correctAnswers / quizData.length) * 100;
    if (percentage === 100) {
        resultMessage.textContent = '太棒了！你是满分安全小卫士！👏';
    } else if (percentage >= 80) {
        resultMessage.textContent = '做得很好！继续学习，你会更棒！💪';
    } else if (percentage >= 60) {
        resultMessage.textContent = '还不错哦，再多看看安全知识吧！📚';
    } else {
        resultMessage.textContent = '加油！认真复习安全守则，下次一定更好！🌟';
    }
}

restartQuiz.addEventListener('click', () => {
    currentQuestion = 0;
    correctAnswers = 0;
    quizCard.style.display = 'block';
    quizResult.style.display = 'none';
    loadQuestion();
});

loadQuestion();

// ==================== 安全小游戏 ====================
const gameScenes = [
    { emoji: '🍭', text: '陌生人给你糖果', dangerous: true },
    { emoji: '👮', text: '警察叔叔帮你找妈妈', dangerous: false },
    { emoji: '🚗', text: '陌生人说顺路送你回家', dangerous: true },
    { emoji: '🏠', text: '爸爸妈妈在家等你', dangerous: false },
    { emoji: '🐕', text: '陌生人请你帮忙找小狗', dangerous: true },
    { emoji: '🏫', text: '和同学一起放学回家', dangerous: false },
    { emoji: '🚪', text: '独自在家给快递员开门', dangerous: true },
    { emoji: '📞', text: '拨打110找警察叔叔', dangerous: false },
    { emoji: '🎁', text: '陌生人说你中奖了，跟他去领奖', dangerous: true },
    { emoji: '👨‍👩‍👧', text: '和爸爸妈妈在商场里', dangerous: false }
];

let gameScore = 0;
let gameTime = 30;
let currentScene = null;
let gameTimer = null;
let gameActive = false;

const gameBoard = document.getElementById('gameBoard');
const gameInstruction = document.getElementById('gameInstruction');
const gameControls = document.getElementById('gameControls');
const gameOver = document.getElementById('gameOver');
const gameScoreEl = document.getElementById('gameScore');
const gameTimeEl = document.getElementById('gameTime');
const startGameBtn = document.getElementById('startGameBtn');
const dangerBtn = document.getElementById('dangerBtn');
const safeBtn = document.getElementById('safeBtn');
const replayGameBtn = document.getElementById('replayGameBtn');
const finalScore = document.getElementById('finalScore');

function startGame() {
    gameScore = 0;
    gameTime = 30;
    gameActive = true;
    gameScoreEl.textContent = '0';
    gameTimeEl.textContent = '30';
    gameInstruction.style.display = 'none';
    gameControls.style.display = 'flex';
    gameOver.style.display = 'none';

    nextScene();

    gameTimer = setInterval(() => {
        gameTime--;
        gameTimeEl.textContent = gameTime;
        if (gameTime <= 0) {
            endGame();
        }
    }, 1000);
}

function nextScene() {
    if (!gameActive) return;

    const randomIndex = Math.floor(Math.random() * gameScenes.length);
    currentScene = gameScenes[randomIndex];

    gameBoard.innerHTML = `
        <div class="game-scene">${currentScene.emoji}</div>
        <div class="game-scene-text">${currentScene.text}</div>
    `;
}

function handleAnswer(isDangerous) {
    if (!gameActive || !currentScene) return;

    if (isDangerous === currentScene.dangerous) {
        gameScore += 10;
        gameScoreEl.textContent = gameScore;
        showSceneFeedback(true);
    } else {
        showSceneFeedback(false);
    }

    setTimeout(() => {
        nextScene();
    }, 600);
}

function showSceneFeedback(isCorrect) {
    const feedback = document.createElement('div');
    feedback.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 4rem;
        font-weight: 900;
        animation: popFeedback 0.6s ease forwards;
        z-index: 10;
        text-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    feedback.textContent = isCorrect ? '✅ +10' : '❌';
    gameBoard.appendChild(feedback);

    setTimeout(() => feedback.remove(), 600);
}

function endGame() {
    gameActive = false;
    clearInterval(gameTimer);
    gameControls.style.display = 'none';
    gameOver.style.display = 'block';
    finalScore.textContent = gameScore;
    gameBoard.innerHTML = '';
}

startGameBtn.addEventListener('click', startGame);
replayGameBtn.addEventListener('click', startGame);
dangerBtn.addEventListener('click', () => handleAnswer(true));
safeBtn.addEventListener('click', () => handleAnswer(false));

// 添加反馈动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes popFeedback {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 0; }
        50% { transform: translate(-50%, -50%) scale(1.3); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1) translateY(-40px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// 平滑滚动（兼容旧浏览器）
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 卡片进入动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 为卡片添加进入动画初始状态
document.querySelectorAll('.rule-card, .trick-card, .myth-item, .step-card, .tip-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});
