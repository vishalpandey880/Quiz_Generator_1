// --- 1. Data ---
let questions = []; // Now dynamic!

// --- 2. State ---
let currentQuestionIndex = 0;
let score = 0;
let canAnswer = true; // Prevents answering twice

// --- 3. DOM Elements ---
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsList = document.getElementById('options-list');
const nextBtn = document.getElementById('next-btn');
const progress = document.getElementById('progress');
const scoreSpan = document.getElementById('score');
const totalSpan = document.getElementById('total-questions');
const restartBtn = document.getElementById('restart-btn');
const shareTwitterBtn = document.getElementById('share-twitter');
const shareWhatsAppBtn = document.getElementById('share-whatsapp');
const copyScoreBtn = document.getElementById('copy-score');

// --- 4. Functions ---

// Helper to decode HTML entities from API (e.g. &quot; -> ")
function decodeHTML(html) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
}

async function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    canAnswer = true;
    nextBtn.innerText = "Next";

    // Show Loading State
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    questionText.innerText = "Loading specific CSE questions...";
    optionsList.innerHTML = ""; // Clear options while loading
    progress.innerText = "";

    try {
        // Fetch 10 questions from Open Trivia DB (Category 18: Science: Computers)
        const res = await fetch('https://opentdb.com/api.php?amount=10&category=18&type=multiple');
        const data = await res.json();

        if (data.response_code !== 0) throw new Error("API Error");

        // Transform API data to our format
        questions = data.results.map(q => {
            const formattedQuestion = decodeHTML(q.question);
            const incorrect = q.incorrect_answers.map(decodeHTML);
            const correct = decodeHTML(q.correct_answer);

            // Combine and Shuffle Options
            const allOptions = [...incorrect, correct];
            allOptions.sort(() => Math.random() - 0.5);

            return {
                question: formattedQuestion,
                options: allOptions,
                answer: allOptions.indexOf(correct) // API gives text, we need index
            };
        });

        loadQuestion();

    } catch (err) {
        questionText.innerText = "Failed to load questions. Please check your connection.";
        console.error(err);
    }
}

function loadQuestion() {
    canAnswer = true; // Enable answering
    const currentQuestion = questions[currentQuestionIndex];

    // Update Text
    questionText.innerText = currentQuestion.question;
    progress.innerText = `Question ${currentQuestionIndex + 1} / ${questions.length}`;

    // Clear previous options
    optionsList.innerHTML = '';

    // Generate Options
    currentQuestion.options.forEach((option, index) => {
        const btn = document.createElement('div');
        btn.classList.add('option-btn');
        btn.innerText = option;

        // Click Event
        btn.addEventListener('click', () => selectOption(index, btn));

        optionsList.appendChild(btn);
    });

    // Update button text on last question
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.innerText = "Finish";
    } else {
        nextBtn.innerText = "Next";
    }
}

function selectOption(selectedIndex, btnElement) {
    if (!canAnswer) return; // Stop if already answered
    canAnswer = false;

    const correctIndex = questions[currentQuestionIndex].answer;
    const allOptions = document.querySelectorAll('.option-btn');

    // Visual Logic
    if (selectedIndex === correctIndex) {
        score++;
        btnElement.classList.add('correct');
    } else {
        btnElement.classList.add('incorrect');
        // Auto-highlight the correct answer so user learns
        allOptions[correctIndex].classList.add('correct');
    }

    btnElement.classList.add('selected');
}

function handleNext() {
    // Force user to select an answer
    if (canAnswer) {
        alert("Please select an answer first!");
        return;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    scoreSpan.innerText = score;
    totalSpan.innerText = questions.length;
}

// --- 5. Event Listeners ---
nextBtn.addEventListener('click', handleNext);
restartBtn.addEventListener('click', initQuiz);

function getShareText() {
    return `I just scored ${score}/${questions.length} in QuizGen! Can you beat me?`;
}

shareTwitterBtn.addEventListener('click', () => {
    const text = getShareText();
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
});

shareWhatsAppBtn.addEventListener('click', () => {
    const text = getShareText();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
});

copyScoreBtn.addEventListener('click', () => {
    const text = getShareText();
    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyScoreBtn.innerText;
        copyScoreBtn.innerText = "Copied!";
        setTimeout(() => copyScoreBtn.innerText = originalText, 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
});

// Start
initQuiz();
