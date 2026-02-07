// Quiz Questions Data
const quizzes = {
    easy: [
        {
            question: "What is GenLayer?",
            options: [
                "A blockchain that uses AI to create verifiable smart contracts",
                "A cryptocurrency exchange platform",
                "A cloud storage service",
                "A social media network"
            ],
            correct: 0
        },
        {
            question: "What are Intelligent Contracts?",
            options: [
                "Smart contracts that can use AI and external data in a verifiable way",
                "Contracts that require manual approval from banks",
                "Contracts written only in Python",
                "Contracts that are automatically executed every hour"
            ],
            correct: 0
        },
        {
            question: "What problem does GenLayer solve for smart contracts?",
            options: [
                "It allows smart contracts to use AI and real-world data verifiably without being exploitable",
                "It makes smart contracts execute faster",
                "It eliminates the need for validators",
                "It replaces Bitcoin with a new currency"
            ],
            correct: 0
        },
        {
            question: "What is the GenVM?",
            options: [
                "The virtual machine that executes Intelligent Contracts on GenLayer",
                "A video game console",
                "A cryptocurrency mining device",
                "A virtual private network service"
            ],
            correct: 0
        },
        {
            question: "How does GenLayer handle AI in smart contracts?",
            options: [
                "It verifies AI inference results through a proof system so contracts can trust AI outputs",
                "It doesn't use AI at all",
                "It copies AI models from other blockchains",
                "It requires AI companies to validate all transactions"
            ],
            correct: 0
        },
        {
            question: "What makes Intelligent Contracts different from regular smart contracts?",
            options: [
                "They can incorporate AI, external data, and complex logic while remaining verifiable",
                "They are written in JavaScript instead of Solidity",
                "They cost less to deploy",
                "They execute instantly without validators"
            ],
            correct: 0
        },
        {
            question: "Can Intelligent Contracts access real-world data?",
            options: [
                "Yes, through a verifiable oracle system that ensures data integrity",
                "No, they can only use blockchain data",
                "Only if the data is paid for",
                "Only if approved by a central authority"
            ],
            correct: 0
        },
        {
            question: "What is the main benefit of using GenLayer for developers?",
            options: [
                "They can build complex applications using AI without worrying about trustlessness",
                "They can build applications 10x faster than Solidity",
                "They don't need to pay any gas fees",
                "They can access private blockchain data"
            ],
            correct: 0
        },
        {
            question: "How does GenLayer ensure security with AI-powered contracts?",
            options: [
                "Through cryptographic proofs that verify AI computations are done correctly",
                "By having all AI results reviewed by humans",
                "By restricting AI to simple calculations only",
                "It doesn't—security is not possible with AI"
            ],
            correct: 0
        },
        {
            question: "What is a key innovation of Intelligent Contracts?",
            options: [
                "They allow deterministic and non-deterministic code to work together verifiably",
                "They allow unlimited gas usage without costs",
                "They eliminate the need for cryptography",
                "They can bypass network consensus requirements"
            ],
            correct: 0
        }
    ],
    hard: [
        {
            question: "What is Optimistic Democracy in GenLayer?",
            options: [
                "A consensus mechanism where validators assume results are correct unless proven otherwise",
                "A voting system where the majority always wins",
                "A method where only certain validators can participate",
                "A way to eliminate all validators from the network"
            ],
            correct: 0
        },
        {
            question: "How do validators work in GenLayer's Optimistic Democracy?",
            options: [
                "They verify proofs and challenge incorrect results if needed, creating economic incentives for honesty",
                "They collect fees from every transaction",
                "They approve all contracts before deployment",
                "They work as a single centralized authority"
            ],
            correct: 0
        },
        {
            question: "What is non-determinism in the context of Intelligent Contracts?",
            options: [
                "When contract execution depends on external inputs like AI results or real-world data",
                "When code has bugs that cause unpredictable behavior",
                "When validators disagree on transaction order",
                "When a contract executes at random times"
            ],
            correct: 0
        },
        {
            question: "What is the Equivalence Principle in GenLayer?",
            options: [
                "The concept that deterministic operations performed once on-chain are equivalent to being performed off-chain if results are cryptographically proven",
                "The rule that all validators must have equal computing power",
                "The idea that all smart contracts must have the same gas limit",
                "The principle that blockchain transactions are equivalent to bank transfers"
            ],
            correct: 0
        },
        {
            question: "How does GenLayer handle non-deterministic computations securely?",
            options: [
                "Through cryptographic proofs that verify results are correct without requiring re-execution",
                "By forcing all computations to be repeated on-chain",
                "By using trusted third parties to validate results",
                "By restricting non-deterministic code entirely"
            ],
            correct: 0
        },
        {
            question: "What role do proofs play in Intelligent Contracts?",
            options: [
                "They cryptographically verify that off-chain computations (including AI) were performed correctly",
                "They replace the need for validators",
                "They slow down contract execution",
                "They prevent any external data from being used"
            ],
            correct: 0
        },
        {
            question: "How does GenLayer prevent validator collusion?",
            options: [
                "Through economic incentives and cryptographic proofs that make dishonesty expensive and detectable",
                "By having only one validator at a time",
                "By using government oversight",
                "Collusion cannot be prevented on any blockchain"
            ],
            correct: 0
        },
        {
            question: "What is the advantage of off-chain computation with on-chain verification?",
            options: [
                "It reduces blockchain costs and congestion while maintaining security through cryptographic proofs",
                "It eliminates the need for cryptography",
                "It makes the network completely centralized",
                "It removes all security guarantees"
            ],
            correct: 0
        },
        {
            question: "How do Intelligent Contracts differ from traditional rollup solutions?",
            options: [
                "They support arbitrary non-deterministic computations including AI, not just deterministic blockchain operations",
                "Rollups are older and completely obsolete",
                "Intelligent Contracts don't use validators at all",
                "They cost significantly more in transaction fees"
            ],
            correct: 0
        },
        {
            question: "What is the relationship between GenVM and cryptographic proofs?",
            options: [
                "The GenVM executes contracts and can generate proofs for non-deterministic operations that validators verify",
                "Proofs are generated before code execution",
                "The GenVM doesn't support cryptographic operations",
                "Proofs and the GenVM operate independently with no connection"
            ],
            correct: 0
        }
    ]
};

// State Management
let currentDifficulty = null;
let currentQuestionIndex = 0;
let currentQuiz = null;
let userAnswers = [];
let timerInterval = null;
let timeRemaining = 20;

// Configuration
const TIMER_DURATION = 20;

// DOM Elements
const homeScreen = document.getElementById('homeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');

const easyBtn = document.getElementById('easyBtn');
const hardBtn = document.getElementById('hardBtn');
const nextBtn = document.getElementById('nextBtn');
const retakeBtn = document.getElementById('retakeBtn');
const homeBtn = document.getElementById('homeBtn');

const questionNumber = document.getElementById('questionNumber');
const totalQuestions = document.getElementById('totalQuestions');
const difficultyBadge = document.getElementById('difficultyBadge');
const questionEl = document.getElementById('question');
const answersContainer = document.getElementById('answersContainer');
const finalScore = document.getElementById('finalScore');
const scoreMessage = document.getElementById('scoreMessage');
const resultsList = document.getElementById('resultsList');
const timerText = document.getElementById('timerText');
const timerProgress = document.getElementById('timerProgress');

// Event Listeners
easyBtn.addEventListener('click', () => startQuiz('easy'));
hardBtn.addEventListener('click', () => startQuiz('hard'));
nextBtn.addEventListener('click', nextQuestion);
retakeBtn.addEventListener('click', () => {
    const difficulty = currentDifficulty;
    resetQuiz();
    startQuiz(difficulty);
});
homeBtn.addEventListener('click', () => {
    resetQuiz();
    showScreen('home');
});

// Functions
function startQuiz(difficulty) {
    currentDifficulty = difficulty;
    currentQuiz = quizzes[difficulty];
    currentQuestionIndex = 0;
    userAnswers = [];
    timeRemaining = TIMER_DURATION;

    difficultyBadge.textContent = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
    totalQuestions.textContent = currentQuiz.length;

    showScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    const question = currentQuiz[currentQuestionIndex];
    
    // Update header
    questionNumber.textContent = currentQuestionIndex + 1;
    questionEl.textContent = question.question;
    
    // Clear previous answers
    answersContainer.innerHTML = '';
    
    // Create answer buttons
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'btn btn-answer';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });
    
    // Reset timer
    timeRemaining = TIMER_DURATION;
    updateTimerDisplay();
    startTimer();
    
    // Reset next button
    nextBtn.disabled = true;
}

function selectAnswer(index) {
    // Don't allow changing answer after selection
    const answerButtons = document.querySelectorAll('.btn-answer');
    answerButtons.forEach(btn => btn.disabled = true);
    
    // Mark selected answer
    answerButtons[index].classList.add('selected');
    
    // Store answer
    userAnswers[currentQuestionIndex] = index;
    
    // Stop timer
    clearInterval(timerInterval);
    
    // Enable next button
    nextBtn.disabled = false;
    
    // Show correct/incorrect feedback after a brief delay
    setTimeout(() => {
        const question = currentQuiz[currentQuestionIndex];
        if (index === question.correct) {
            answerButtons[index].classList.remove('selected');
            answerButtons[index].classList.add('correct');
        } else {
            answerButtons[index].classList.remove('selected');
            answerButtons[index].classList.add('incorrect');
            answerButtons[question.correct].classList.add('correct');
        }
    }, 300);
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            timeoutQuestion();
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerText.textContent = timeRemaining;
    
    // Update timer color based on time remaining
    if (timeRemaining > 10) {
        timerText.classList.remove('warning', 'danger');
        timerProgress.classList.remove('warning', 'danger');
    } else if (timeRemaining > 5) {
        timerText.classList.remove('danger');
        timerText.classList.add('warning');
        timerProgress.classList.remove('danger');
        timerProgress.classList.add('warning');
    } else {
        timerText.classList.add('danger');
        timerProgress.classList.add('danger');
    }
    
    // Update SVG stroke
    const percent = (timeRemaining / TIMER_DURATION) * 100;
    const circumference = 282.743;
    const offset = circumference - (percent / 100) * circumference;
    timerProgress.style.strokeDashoffset = offset;
}

function timeoutQuestion() {
    // Mark question as unanswered (wrong)
    userAnswers[currentQuestionIndex] = -1;
    
    // Disable all buttons
    const answerButtons = document.querySelectorAll('.btn-answer');
    answerButtons.forEach(btn => btn.disabled = true);
    
    // Show correct answer
    const question = currentQuiz[currentQuestionIndex];
    answerButtons[question.correct].classList.add('correct');
    
    // Enable next button
    nextBtn.disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuiz.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    clearInterval(timerInterval);
    
    // Calculate score
    let score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === currentQuiz[index].correct) {
            score++;
        }
    });
    
    // Display score
    finalScore.textContent = score;
    
    // Display message based on score
    const percentage = (score / currentQuiz.length) * 100;
    if (percentage === 100) {
        scoreMessage.textContent = "Perfect! You are a GenLayer expert! 🎉";
    } else if (percentage >= 80) {
        scoreMessage.textContent = "Excellent! You know GenLayer well! 🌟";
    } else if (percentage >= 60) {
        scoreMessage.textContent = "Good job! Keep learning about GenLayer! 📚";
    } else if (percentage >= 40) {
        scoreMessage.textContent = "Nice try! Review the GenLayer docs for more info. 💡";
    } else {
        scoreMessage.textContent = "Keep exploring GenLayer's concepts! 🚀";
    }
    
    // Display results list
    resultsList.innerHTML = '';
    userAnswers.forEach((answer, index) => {
        const question = currentQuiz[index];
        const isCorrect = answer === question.correct;
        const resultItem = document.createElement('div');
        resultItem.className = `result-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        if (answer === -1) {
            resultItem.innerHTML = `
                <div class="result-item-title">Q${index + 1}: ${question.question}</div>
                <div class="result-item-answer">Time ran out ⏱️</div>
                <div class="result-item-answer">Correct: ${question.options[question.correct]}</div>
            `;
        } else {
            resultItem.innerHTML = `
                <div class="result-item-title">Q${index + 1}: ${question.question}</div>
                <div class="result-item-answer">Your answer: ${question.options[answer]}</div>
                ${!isCorrect ? `<div class="result-item-answer">Correct: ${question.options[question.correct]}</div>` : ''}
            `;
        }
        
        resultsList.appendChild(resultItem);
    });
    
    showScreen('results');
}

function showScreen(screen) {
    homeScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    
    switch(screen) {
        case 'home':
            homeScreen.classList.add('active');
            break;
        case 'quiz':
            quizScreen.classList.add('active');
            break;
        case 'results':
            resultsScreen.classList.add('active');
            break;
    }
}

function resetQuiz() {
    clearInterval(timerInterval);
    currentDifficulty = null;
    currentQuestionIndex = 0;
    currentQuiz = null;
    userAnswers = [];
    timeRemaining = TIMER_DURATION;
}

// Initialize
showScreen('home');
