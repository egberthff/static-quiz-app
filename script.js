// Simple Quiz App - script.js
// Data shape: Array of { question: string, choices: string[], correct: number }
const questions = [
  {
    question: "Which language runs in a web browser?",
    choices: ["Java", "C", "Python", "JavaScript"],
    correct: 3
  },
  {
    question: "What does CSS stand for?",
    choices: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Computer Style Sheets"],
    correct: 1
  },
  {
    question: "Which HTML element do we put the JavaScript in?",
    choices: ["<scripting>", "<script>", "<js>", "<javascript>"],
    correct: 1
  },
  {
    question: "What does DOM stand for?",
    choices: ["Document Object Model", "Display Object Management", "Digital Ordinance Model", "Data Object Management"],
    correct: 0
  },
  {
    question: "Which HTTP method is typically used to retrieve data?",
    choices: ["POST", "GET", "PUT", "DELETE"],
    correct: 1
  },
  {
    question: "Which keyword declares a block-scoped variable in JavaScript?",
    choices: ["var", "let", "function", "const"],
    correct: 1
  },
  {
    question: "Which semantic HTML element represents a self-contained composition that could be distributed independently?",
    choices: ["<section>", "<article>", "<div>", "<aside>"],
    correct: 1
  },
  {
    question: "Which CSS property controls the space between lines of text?",
    choices: ["letter-spacing", "line-height", "word-spacing", "text-indent"],
    correct: 1
  },
  {
    question: "In accessibility, what does WCAG stand for?",
    choices: ["Web Content Accessibility Guidelines", "World Content Accessibility Guide", "Web Content Authoring Guide", "Wide Content Accessibility Goals"],
    correct: 0
  },
  {
    question: "Which of the following is NOT a programming paradigm?",
    choices: ["Functional", "Object-oriented", "Procedural", "Chromatic"],
    correct: 3
  },
  {
    question: "Which tool is commonly used to inspect and debug web pages in the browser?",
    choices: ["DevTools", "Task Manager", "Registry Editor", "Terminal"],
    correct: 0
  }
];

// App state
let currentIndex = 0;
let score = 0;
let answered = false;

// DOM refs
const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const progressCurrent = document.getElementById('current-num');
const progressTotal = document.getElementById('total-num');
const resultSection = document.getElementById('result');
const quizSection = document.getElementById('quiz');
const finalScoreEl = document.getElementById('final-score');
const resultRestart = document.getElementById('result-restart');
const partialScoreEl = document.getElementById('partial-score');

// Initialize
initialize();

function initialize(){
  progressTotal.textContent = questions.length;
  restartBtn.addEventListener('click', restart);
  nextBtn.addEventListener('click', onNext);
  resultRestart.addEventListener('click', restart);
  loadQuestion();
}

// Update partial score display (top-right)
function updatePartialScore(){
  if(!partialScoreEl) return;
  partialScoreEl.textContent = `Score: ${score} / ${questions.length}`;
}

function loadQuestion(){
  answered = false;
  nextBtn.disabled = true;
  progressCurrent.textContent = currentIndex + 1;
  const q = questions[currentIndex];
  questionEl.textContent = q.question;
  // Clear choices
  choicesEl.innerHTML = '';

  // update partial score whenever a question loads
  updatePartialScore();

  q.choices.forEach((choiceText, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'choice';
    btn.setAttribute('role', 'listitem');
    btn.setAttribute('aria-pressed', 'false');
    btn.dataset.index = i;
    // Build nodes using textContent so any characters like <script> display correctly
    const labelSpan = document.createElement('span');
    labelSpan.className = 'choice-label';
    labelSpan.textContent = `${String.fromCharCode(65 + i)}.`;

    const textSpan = document.createElement('span');
    textSpan.className = 'choice-text';
    textSpan.textContent = choiceText;

    btn.appendChild(labelSpan);
    btn.appendChild(document.createTextNode(' '));
    btn.appendChild(textSpan);
    btn.addEventListener('click', onSelect);
    choicesEl.appendChild(btn);
  });

  // If last question, change next button label to "Finish" for clarity
  nextBtn.textContent = (currentIndex === questions.length - 1) ? 'Finish' : 'Next';
}

function onSelect(e){
  if(answered) return; // prevent re-answering
  const selectedBtn = e.currentTarget;
  const selectedIndex = Number(selectedBtn.dataset.index);
  const q = questions[currentIndex];

  // Mark answered to allow Next
  answered = true;
  nextBtn.disabled = false;

  // Disable all choices visually and via attribute
  const allChoices = Array.from(choicesEl.querySelectorAll('.choice'));
  allChoices.forEach(btn => {
    // mark all as disabled for interaction
    btn.classList.add('disabled');
    btn.setAttribute('aria-pressed', 'false');
    btn.disabled = true;
    // mute any not selected; the selected button will be handled below
    if (btn !== selectedBtn) {
      btn.classList.add('muted');
    } else {
      btn.classList.remove('muted');
    }
  });

  // Mark selected and correct/incorrect
  const correctIndex = q.correct;
  const correctBtn = choicesEl.querySelector(`.choice[data-index='${correctIndex}']`);
  if(selectedIndex === correctIndex){
    selectedBtn.classList.add('correct');
    selectedBtn.setAttribute('aria-pressed', 'true');
    score++;
    // update partial score immediately when correct
    updatePartialScore();
  } else {
    selectedBtn.classList.add('incorrect');
    selectedBtn.setAttribute('aria-pressed', 'true');
    if(correctBtn) correctBtn.classList.add('correct');
    if(correctBtn) correctBtn.setAttribute('aria-pressed', 'true');
    // Ensure the correct answer is not visually muted so it's clearly visible
    if (correctBtn && correctBtn.classList.contains('muted')) {
      correctBtn.classList.remove('muted');
    }
  }
  
  // Move keyboard focus to the Next button so keyboard users can continue quickly
  // If this was the last question, show results immediately (small delay to let user see feedback)
  if (currentIndex === questions.length - 1) {
    setTimeout(() => {
      showResults();
    }, 700);
  } else {
    nextBtn.focus();
  }
}

function onNext(){
  if(!answered) return; // should not happen because Next is disabled until answered
  currentIndex++;
  if(currentIndex < questions.length){
    loadQuestion();
    // show restart in case user wants to restart mid-quiz
    restartBtn.hidden = false;
  } else {
    showResults();
  }
}

function showResults(){
  // Hide quiz area and show result area. Toggle both the `hidden` attribute and the `hidden` CSS class
  quizSection.classList.add('hidden');
  quizSection.hidden = true;
  quizSection.setAttribute('aria-hidden', 'true');

  resultSection.classList.remove('hidden');
  resultSection.hidden = false;
  resultSection.setAttribute('aria-hidden', 'false');

  // Update final score display
  finalScoreEl.textContent = `You scored ${score} / ${questions.length}`;
}

function restart(){
  currentIndex = 0;
  score = 0;
  answered = false;
  // Hide result area and show quiz area again (toggle class + attribute)
  resultSection.classList.add('hidden');
  resultSection.hidden = true;

  quizSection.classList.remove('hidden');
  quizSection.hidden = false;
  quizSection.setAttribute('aria-hidden', 'false');

  restartBtn.hidden = true;
  // reset partial score display
  updatePartialScore();
  loadQuestion();
}
