/**
 * Trivia CLI Game
 * A command-line trivia quiz with timer, scoring, and feedback.
 * Author: Henry Muchiri
 */

const readline = require("readline");

// ─── Questions Bank ───────────────────────────────────────────────────────────

const questions = [
  {
    question: "What does 'HTML' stand for?",
    options: [
      "A) HyperText Markup Language",
      "B) HighText Machine Language",
      "C) HyperText and links Markup Language",
      "D) None of the above",
    ],
    answer: "A",
  },
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    options: ["A) var", "B) let", "C) define", "D) set"],
    answer: "B",
  },
  {
    question: "What method adds an element to the END of a JavaScript array?",
    options: ["A) unshift()", "B) push()", "C) append()", "D) add()"],
    answer: "B",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "A) Colorful Style Sheets",
      "B) Computer Style Sheets",
      "C) Cascading Style Sheets",
      "D) Creative Style Sheets",
    ],
    answer: "C",
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["A) Boolean", "B) Float", "C) String", "D) Undefined"],
    answer: "B",
  },
  {
    question: "What does the `typeof` operator return for an array?",
    options: ["A) 'array'", "B) 'list'", "C) 'object'", "D) 'collection'"],
    answer: "C",
  },
  {
    question: "Which method iterates over an array and returns a NEW array?",
    options: ["A) forEach()", "B) filter()", "C) reduce()", "D) map()"],
    answer: "D",
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    options: ["A) /* */", "B) //", "C) #", "D) --"],
    answer: "B",
  },
  {
    question: "What does `===` check in JavaScript?",
    options: [
      "A) Value only",
      "B) Type only",
      "C) Value and type",
      "D) Neither value nor type",
    ],
    answer: "C",
  },
  {
    question: "Which built-in method removes the LAST element from an array?",
    options: ["A) pop()", "B) shift()", "C) remove()", "D) delete()"],
    answer: "A",
  },
];

// ─── Game State ───────────────────────────────────────────────────────────────

let score = 0;
let currentIndex = 0;
let timerInterval = null;
let secondsElapsed = 0;
let gameStartTime = null;

// ─── Readline Interface ───────────────────────────────────────────────────────

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ─── Utility Functions ────────────────────────────────────────────────────────

/**
 * Formats seconds into MM:SS string.
 * @param {number} totalSeconds
 * @returns {string}
 */
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Starts the elapsed-time timer */
function startTimer() {
  gameStartTime = Date.now();
  timerInterval = setInterval(() => {
    secondsElapsed++;
  }, 1000);
}

/** Stops the timer and returns total elapsed seconds */
function stopTimer() {
  clearInterval(timerInterval);
  return secondsElapsed;
}

/** Prints a styled horizontal divider */
function printDivider() {
  console.log("\n" + "─".repeat(50) + "\n");
}

/**
 * Returns a performance message based on score percentage.
 * Uses map() over rating thresholds — satisfies array iteration requirement.
 * @param {number} pct - score percentage (0–100)
 * @returns {string}
 */
function getPerformanceMessage(pct) {
  const ratings = [
    { min: 90, label: "🏆 Outstanding! You're a trivia master!" },
    { min: 70, label: "🎉 Great job! Well done!" },
    { min: 50, label: "👍 Good effort! Keep practising!" },
    { min: 0, label: "📚 Keep studying — you'll improve!" },
  ];

  // map each rating to a match flag, then find the first that fits
  return ratings.map((r) => (pct >= r.min ? r.label : null)).filter(Boolean)[0];
}

// ─── Core Game Functions ──────────────────────────────────────────────────────

/** Displays the welcome banner */
function showWelcome() {
  console.clear();
  console.log("╔══════════════════════════════════════════════╗");
  console.log("║          🎯  JavaScript Trivia CLI            ║");
  console.log("║         Test your web-dev knowledge!          ║");
  console.log("╚══════════════════════════════════════════════╝");
  printDivider();
  console.log(`  📋  Questions : ${questions.length}`);
  console.log(`  ⏱️   Timer     : counts up as you play`);
  console.log(`  📝  Format    : Multiple choice (A / B / C / D)`);
  printDivider();
}

/**
 * Displays a single question.
 * @param {object} q - question object
 * @param {number} index - 0-based index
 */
function displayQuestion(q, index) {
  console.log(`Question ${index + 1} of ${questions.length}`);
  console.log(`⏱  Elapsed: ${formatTime(secondsElapsed)}\n`);
  console.log(`❓ ${q.question}\n`);
  q.options.forEach((opt) => console.log(`   ${opt}`));
  console.log();
}

/**
 * Processes the player's answer.
 * @param {string} input - raw user input
 * @param {object} q - current question
 */
function checkAnswer(input, q) {
  const userAnswer = input.trim().toUpperCase();
  const validChoices = ["A", "B", "C", "D"];

  if (!validChoices.includes(userAnswer)) {
    console.log("⚠️  Invalid input — please enter A, B, C, or D.\n");
    return false; // signal: re-prompt same question
  }

  if (userAnswer === q.answer) {
    score++;
    console.log("✅ Correct!\n");
  } else {
    console.log(`❌ Wrong! The correct answer was: ${q.answer}\n`);
  }
  return true; // signal: advance to next question
}

/** Shows the final results screen */
function showResults() {
  const totalTime = stopTimer();
  const percentage = Math.round((score / questions.length) * 100);
  const message = getPerformanceMessage(percentage);

  printDivider();
  console.log("           🏁  GAME OVER — Final Results\n");
  console.log(`   Score      : ${score} / ${questions.length} (${percentage}%)`);
  console.log(`   Time taken : ${formatTime(totalTime)}`);
  console.log(`\n   ${message}`);
  printDivider();
}

// ─── Question Loop (recursive async) ─────────────────────────────────────────

/**
 * Asks the current question and loops until all are answered.
 * Uses recursion + readline async to handle user input question-by-question.
 */
function askQuestion() {
  if (currentIndex >= questions.length) {
    showResults();
    rl.close();
    return;
  }

  const q = questions[currentIndex];
  displayQuestion(q, currentIndex);

  rl.question("Your answer (A/B/C/D): ", (input) => {
    const valid = checkAnswer(input, q);
    if (valid) {
      currentIndex++;
    }
    askQuestion(); // recurse — next question or re-prompt
  });
}

// ─── Entry Point ──────────────────────────────────────────────────────────────

showWelcome();

rl.question("Press ENTER to start the quiz...", () => {
  console.clear();
  startTimer();
  askQuestion();
});