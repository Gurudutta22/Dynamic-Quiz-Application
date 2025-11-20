const ALL_QUESTIONS = [
  {
    id: 1,
    category: 'general',
    difficulty: 'easy',
    text: 'Which planet is known as the Red Planet?',
    options: ['Earth', 'Mars', 'Venus', 'Jupiter'],
    answer: 1
  },
  {
    id: 2,
    category: 'general',
    difficulty: 'medium',
    text: 'What is the capital city of Australia?',
    options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
    answer: 2
  },
  {
    id: 3,
    category: 'general',
    difficulty: 'hard',
    text: 'In what year was the World Wide Web first released to the public?',
    options: ['1987', '1989', '1991', '1993'],
    answer: 2
  },
  {
    id: 4,
    category: 'math',
    difficulty: 'easy',
    text: 'What is 9 × 7?',
    options: ['54', '56', '63', '72'],
    answer: 2
  },
  {
    id: 5,
    category: 'math',
    difficulty: 'medium',
    text: 'What is the derivative of x³?',
    options: ['3x²', '3x³', 'x²', 'x³/3'],
    answer: 0
  },
  {
    id: 6,
    category: 'math',
    difficulty: 'hard',
    text: 'What is the determinant of [[2,3],[5,4]]?',
    options: ['-7', '7', '14', '22'],
    answer: 0
  },
  {
    id: 7,
    category: 'programming',
    difficulty: 'easy',
    text: 'Which HTML tag is used to link JavaScript files?',
    options: ['<script>', '<link>', '<style>', '<meta>'],
    answer: 0
  },
  {
    id: 8,
    category: 'programming',
    difficulty: 'medium',
    text: 'What does JSON stand for?',
    options: [
      'JavaScript Object Notation',
      'Java Syntax Object Namespace',
      'Java Source Open Network',
      'Joint Syntax Object Number'
    ],
    answer: 0
  },
  {
    id: 9,
    category: 'programming',
    difficulty: 'hard',
    text: 'Which algorithm has an average time complexity of O(n log n)?',
    options: ['Bubble sort', 'Merge sort', 'Counting sort', 'Linear search'],
    answer: 1
  },
  {
    id: 10,
    category: 'general',
    difficulty: 'easy',
    text: 'How many continents are there on Earth?',
    options: ['5', '6', '7', '8'],
    answer: 2
  },
  {
    id: 11,
    category: 'math',
    difficulty: 'medium',
    text: 'What is the value of π (pi) rounded to two decimals?',
    options: ['3.12', '3.14', '3.16', '3.18'],
    answer: 1
  },
  {
    id: 12,
    category: 'programming',
    difficulty: 'medium',
    text: 'Which HTTP status code means “Not Found”?',
    options: ['200', '301', '404', '500'],
    answer: 2
  },
  {
    id: 13,
    category: 'general',
    difficulty: 'hard',
    text: 'Who developed the theory of general relativity?',
    options: ['Isaac Newton', 'Albert Einstein', 'Niels Bohr', 'Marie Curie'],
    answer: 1
  },
  {
    id: 14,
    category: 'math',
    difficulty: 'easy',
    text: 'What is the square root of 144?',
    options: ['10', '11', '12', '13'],
    answer: 2
  },
  {
    id: 15,
    category: 'programming',
    difficulty: 'hard',
    text: 'Which data structure is used to implement recursion by default?',
    options: ['Queue', 'Stack', 'Heap', 'Graph'],
    answer: 1
  }
];

const elements = {
  categorySelect: document.getElementById('categorySelect'),
  difficultySelect: document.getElementById('difficultySelect'),
  numQuestionsSelect: document.getElementById('numQuestions'),
  startBtn: document.getElementById('startBtn'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  submitBtn: document.getElementById('submitBtn'),
  restartBtn: document.getElementById('restartBtn'),
  quizSection: document.getElementById('quiz'),
  resultsSection: document.getElementById('results'),
  startSection: document.querySelector('#start') || document.querySelector('section.card'),
  currentIndexEl: document.getElementById('currentIndex'),
  totalQuestionsEl: document.getElementById('totalQuestions'),
  questionText: document.getElementById('questionText'),
  optionsList: document.getElementById('optionsList'),
  timeRemainingEl: document.getElementById('timeRemaining'),
  resTotal: document.getElementById('resTotal'),
  resCorrect: document.getElementById('resCorrect'),
  resIncorrect: document.getElementById('resIncorrect'),
  resScore: document.getElementById('resScore'),
  timeChartCanvas: document.getElementById('timeChart'),
  pieChartCanvas: document.getElementById('pieChart')
};

const difficultyTimers = {
  easy: 25,
  medium: 20,
  hard: 15
};

let quizQuestions = [];
let totalQuestions = 0;
let currentIndex = 0;
let answers = [];
let timeSpent = [];
let timerInterval = null;
let timeLeft = 0;
let perQuestionTime = difficultyTimers.medium;
let timeChartInstance = null;
let pieChartInstance = null;

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function uniqueById(list) {
  const seen = new Map();
  list.forEach((item) => {
    if (!seen.has(item.id)) {
      seen.set(item.id, item);
    }
  });
  return Array.from(seen.values());
}

function buildQuestionPool(category, difficulty, count) {
  const exact = ALL_QUESTIONS.filter(
    (q) => q.category === category && q.difficulty === difficulty
  );
  const similar = ALL_QUESTIONS.filter(
    (q) => q.category === category || q.difficulty === difficulty
  );
  const mixed = uniqueById([...exact, ...similar, ...ALL_QUESTIONS]);
  return shuffle(mixed).slice(0, count);
}

function startQuiz() {
  const category = elements.categorySelect?.value || 'general';
  const difficulty = elements.difficultySelect?.value || 'medium';
  totalQuestions = parseInt(elements.numQuestionsSelect?.value || '10', 10);
  perQuestionTime = difficultyTimers[difficulty] || difficultyTimers.medium;

  quizQuestions = buildQuestionPool(category, difficulty, totalQuestions);

  if (quizQuestions.length === 0) {
    alert('No questions available for the selected filters.');
    return;
  }

  currentIndex = 0;
  answers = Array(quizQuestions.length).fill(null);
  timeSpent = Array(quizQuestions.length).fill(0);
  elements.totalQuestionsEl.textContent = quizQuestions.length;
  showSection(elements.quizSection);
  hideSection(elements.resultsSection);
  hideSection(elements.startSection);
  renderQuestion();
}

function renderQuestion() {
  if (!quizQuestions.length) return;
clearInterval(timerInterval);
  const question = quizQuestions[currentIndex];
  elements.currentIndexEl.textContent = currentIndex + 1;
  elements.questionText.textContent = question.text;
  elements.optionsList.innerHTML = '';

  question.options.forEach((option, index) => {
const li = document.createElement('li');
    li.dataset.index = index;
    li.textContent = option;
    if (answers[currentIndex] === index) {
      li.classList.add('selected');
    }
    li.addEventListener('click', () => selectOption(index));
    elements.optionsList.appendChild(li);
  });

timeLeft = perQuestionTime;
  elements.timeRemainingEl.textContent = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft -= 1;
    elements.timeRemainingEl.textContent = timeLeft;
    timeSpent[currentIndex] += 1;
    if (timeLeft <= 0) {
clearInterval(timerInterval);
      if (currentIndex < quizQuestions.length - 1) {
        currentIndex += 1;
renderQuestion();
} else {
submitQuiz();
}
}
  }, 1000);
}

function selectOption(index) {
answers[currentIndex] = index;
  Array.from(elements.optionsList.children).forEach((li) =>
    li.classList.remove('selected')
  );
  const selected = Array.from(elements.optionsList.children).find(
    (li) => Number(li.dataset.index) === index
  );
  if (selected) {
    selected.classList.add('selected');
  }
}

function submitQuiz() {
  if (!quizQuestions.length) return;
  clearInterval(timerInterval);
  const correct = answers.reduce((sum, ans, idx) => {
    if (ans === quizQuestions[idx].answer) {
      return sum + 1;
    }
    return sum;
  }, 0);
  const incorrect = quizQuestions.length - correct;
  const score = Math.round((correct / quizQuestions.length) * 100);

  elements.resTotal.textContent = quizQuestions.length;
  elements.resCorrect.textContent = correct;
  elements.resIncorrect.textContent = incorrect;
  elements.resScore.textContent = Number.isNaN(score) ? '0' : score;

  hideSection(elements.quizSection);
  showSection(elements.resultsSection);
  updateCharts(correct, incorrect);
}

function updateCharts(correct, incorrect) {
  if (typeof Chart === 'undefined') {
    if (elements.timeChartCanvas) elements.timeChartCanvas.style.display = 'none';
    if (elements.pieChartCanvas) elements.pieChartCanvas.style.display = 'none';
    return;
  }

  const ctxTime = elements.timeChartCanvas?.getContext('2d');
  const ctxPie = elements.pieChartCanvas?.getContext('2d');

  if (timeChartInstance) timeChartInstance.destroy();
  if (pieChartInstance) pieChartInstance.destroy();

  if (ctxTime) {
    timeChartInstance = new Chart(ctxTime, {
      type: 'bar',
      data: {
        labels: quizQuestions.map((_, i) => `Q${i + 1}`),
        datasets: [
          {
            label: 'Seconds spent',
            data: timeSpent,
            backgroundColor: '#1f6feb'
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } }
      }
    });
  }

  if (ctxPie) {
    pieChartInstance = new Chart(ctxPie, {
      type: 'pie',
      data: {
        labels: ['Correct', 'Incorrect'],
        datasets: [
          {
            data: [correct, incorrect],
            backgroundColor: ['#2ebd59', '#e74c3c']
          }
        ]
      },
      options: { responsive: true }
    });
  }
}

function showSection(section) {
  if (!section) return;
  section.classList.remove('hidden');
}

function hideSection(section) {
  if (!section) return;
  section.classList.add('hidden');
}

function goToPrevious() {
  if (currentIndex === 0) return;
clearInterval(timerInterval);
  currentIndex -= 1;
renderQuestion();
}

function goToNext() {
  if (currentIndex >= quizQuestions.length - 1) return;
  clearInterval(timerInterval);
  currentIndex += 1;
  renderQuestion();
}

function resetState() {
clearInterval(timerInterval);
  quizQuestions = [];
  answers = [];
  timeSpent = [];
  currentIndex = 0;
  elements.currentIndexEl.textContent = '0';
  elements.totalQuestionsEl.textContent = '0';
  elements.questionText.textContent = '';
  elements.optionsList.innerHTML = '';
  elements.timeRemainingEl.textContent = '0';
  if (timeChartInstance) timeChartInstance.destroy();
  if (pieChartInstance) pieChartInstance.destroy();
  timeChartInstance = null;
  pieChartInstance = null;
  if (elements.timeChartCanvas) elements.timeChartCanvas.style.display = '';
  if (elements.pieChartCanvas) elements.pieChartCanvas.style.display = '';
}

elements.startBtn?.addEventListener('click', startQuiz);
elements.prevBtn?.addEventListener('click', goToPrevious);
elements.nextBtn?.addEventListener('click', goToNext);
elements.submitBtn?.addEventListener('click', submitQuiz);
elements.restartBtn?.addEventListener('click', () => {
  resetState();
  hideSection(elements.resultsSection);
  hideSection(elements.quizSection);
  showSection(elements.startSection);
});