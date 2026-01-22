const questions = [
  {
    question: "Which keyword is used to decalre a variable in javascript?",
    options: ["var", "int", "string", "define"],
    answer: 0
  },
  {
    question: "Which method convert JSON to a javascript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
    answer: 0
  },
  {
    question: "Which function runs after a delay?",
    options: ["setInterval()", "setTimeout()", "wait()", "delay()"],
    answer: 1
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["*/ /*", "/* */", "//", "#"],
    answer: 2
  },
  {
    question: "Which array method adda item to the end?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0
  }
];

let currentQuestion = 0;
let selectedAnswers = [];
let correct = 0;
let timer;
let timeLeft = 300;
const totalTime = 300;

const quizBody = document.getElementById("quizBody");
const nextBtn = document.getElementById("nextBtn");
const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const timerEl = document.getElementById("timer");
const resultsContainer = document.getElementById("resultsContainer");
const finalScore = document.getElementById("finalScore");
const correctCount = document.getElementById("correctCount");
const incorrectCount = document.getElementById("incorrectCount");
const totalQuestions = document.getElementById("totalQuestions");
const timeTaken = document.getElementById("timeTaken");
const restartBtn = document.getElementById("restartBtn");

const startTimer = () => {
  timer = setInterval(() => {
    timeLeft--;
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");
    timerEl.textContent = `${minutes}:${seconds}`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      showResults();
    }
  }, 1000);
};

function loadQuestion() {
  nextBtn.disabled = true;
  const q = questions[currentQuestion];

  quizBody.innerHTML = `
    <h4 class="mb-4">${q.question}</h4>
    <div class="options-wrapper">
      ${q.options
      .map(
        (opt, i) => `
          <div class="answer-option" data-index="${i}">
            ${opt}
          </div>
        `
      )
      .join("")}
    </div>
  `;

  document.querySelectorAll(".answer-option").forEach(option => {
    option.addEventListener("click", () => selectAnswer(option));
  });

  updateUI();
}

function selectAnswer(option) {
  document.querySelectorAll(".answer-option").forEach(opt => {
    opt.classList.remove("active");
  });

  option.classList.add("active");
  selectedAnswers[currentQuestion] = Number(option.dataset.index);
  nextBtn.disabled = false;
}

function updateUI() {
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
}

nextBtn.addEventListener("click", () => {
  const options = document.querySelectorAll(".answer-option");
  const correctIndex = questions[currentQuestion].answer;
  const selectIndex = selectedAnswers[currentQuestion];

  options.forEach((opt, index) => {
    opt.classList.add("disabled");

    if (index === correctIndex) {
      opt.classList.add("correct");
    }

    if (index === selectIndex && selectIndex !== correctIndex) {
      opt.classList.add("incorrect");
    }
  });

  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showResults();
    }
  }, 900);
});

function showResults() {
  clearInterval(timer);
  correct = 0;

  questions.forEach((q, i) => {
    if (selectedAnswers[i] === q.answer) correct++;
  });

  const incorrect = questions.length - correct;
  const scorePercent = Math.round((correct / questions.length) * 100);
  const timeUsed = totalTime - timeLeft;

  quizBody.style.display = "none";
  document.getElementById("quizFooter").style.display = "none";
  resultsContainer.style.display = "block";

  finalScore.textContent = `${scorePercent}%`;
  correctCount.textContent = correct;
  incorrectCount.textContent = incorrect;
  totalQuestions.textContent = questions.length;
  timeTaken.textContent = `${Math.floor(timeUsed / 60)}:${String(timeUsed % 60).padStart(2, "0")}`;

  const messageEl = document.getElementById("resultsMessage");

  if (scorePercent >= 90) {
    messageEl.textContent = "Excellent Nice Performance!";
  } else if (scorePercent >= 80) {
    messageEl.textContent = "Very Nice, Keep It!";
  } else if (scorePercent >= 50) {
    messageEl.textContent = "Good Job!!!";
  } else {
    messageEl.textContent = "Keep practicing. You all get better.";
  }
}

restartBtn.addEventListener("click", () => {
  location.reload();
});

startTimer();
loadQuestion();
