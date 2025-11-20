// Quiz questions database
const quizQuestions = {
    general: {
        easy: [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "How many continents are there?",
                options: ["5", "6", "7", "8"],
                correct: 2
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic", "Indian", "Arctic", "Pacific"],
                correct: 3
            },
            {
                question: "Which animal is known as the 'King of the Jungle'?",
                options: ["Tiger", "Lion", "Elephant", "Gorilla"],
                correct: 1
            }
        ],
        medium: [
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "Which famous scientist developed the theory of relativity?",
                options: ["Isaac Newton", "Albert Einstein", "Nikola Tesla", "Marie Curie"],
                correct: 1
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                correct: 2
            },
            {
                question: "Which country is home to the kangaroo?",
                options: ["South Africa", "Australia", "Brazil", "India"],
                correct: 1
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: 1
            }
        ],
        hard: [
            {
                question: "Which element has the highest melting point?",
                options: ["Tungsten", "Carbon", "Osmium", "Rhenium"],
                correct: 0
            },
            {
                question: "What is the smallest country in the world?",
                options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                correct: 1
            },
            {
                question: "Which planet has the most moons?",
                options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correct: 1
            },
            {
                question: "What is the most abundant gas in Earth's atmosphere?",
                options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
                correct: 2
            },
            {
                question: "Which ancient wonder was located in Babylon?",
                options: ["Great Pyramid", "Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria"],
                correct: 1
            }
        ]
    },
    science: {
        easy: [
            {
                question: "What is H2O?",
                options: ["Hydrogen", "Oxygen", "Water", "Helium"],
                correct: 2
            },
            {
                question: "What force pulls objects toward the Earth?",
                options: ["Magnetism", "Gravity", "Friction", "Inertia"],
                correct: 1
            },
            {
                question: "Which organ pumps blood throughout the body?",
                options: ["Liver", "Heart", "Brain", "Lungs"],
                correct: 1
            },
            {
                question: "What is the closest star to Earth?",
                options: ["Proxima Centauri", "Sirius", "Sun", "Alpha Centauri"],
                correct: 2
            },
            {
                question: "What gas do plants absorb from the atmosphere?",
                options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                correct: 2
            }
        ],
        medium: [
            {
                question: "What is the atomic number of carbon?",
                options: ["6", "12", "14", "8"],
                correct: 0
            },
            {
                question: "Which planet is known for its prominent rings?",
                options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
                correct: 1
            },
            {
                question: "What is the speed of light?",
                options: ["299,792 km/s", "150,000 km/s", "1,080 km/h", "30,000 km/s"],
                correct: 0
            },
            {
                question: "What is the main component of the Sun?",
                options: ["Oxygen", "Helium", "Hydrogen", "Carbon"],
                correct: 2
            },
            {
                question: "Which blood type is known as the universal donor?",
                options: ["A", "B", "AB", "O"],
                correct: 3
            }
        ],
        hard: [
            {
                question: "What is the study of fungi called?",
                options: ["Mycology", "Entomology", "Botany", "Zoology"],
                correct: 0
            },
            {
                question: "Which element is liquid at room temperature?",
                options: ["Bromine", "Gallium", "Mercury", "All of the above"],
                correct: 3
            },
            {
                question: "What is the most abundant element in the universe?",
                options: ["Oxygen", "Carbon", "Hydrogen", "Helium"],
                correct: 2
            },
            {
                question: "Which subatomic particle has a positive charge?",
                options: ["Electron", "Neutron", "Proton", "Photon"],
                correct: 2
            },
            {
                question: "What is the largest organ in the human body?",
                options: ["Liver", "Brain", "Skin", "Intestine"],
                correct: 2
            }
        ]
    },
    history: {
        easy: [
            {
                question: "Who was the first President of the United States?",
                options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
                correct: 1
            },
            {
                question: "In which year did World War II end?",
                options: ["1943", "1945", "1947", "1950"],
                correct: 1
            },
            {
                question: "Which ancient civilization built the pyramids?",
                options: ["Greeks", "Romans", "Egyptians", "Mayans"],
                correct: 2
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            },
            {
                question: "Which empire was ruled by Julius Caesar?",
                options: ["Greek", "Roman", "Egyptian", "Persian"],
                correct: 1
            }
        ],
        medium: [
            {
                question: "When did the American Civil War begin?",
                options: ["1776", "1812", "1861", "1898"],
                correct: 2
            },
            {
                question: "Who was the first woman to win a Nobel Prize?",
                options: ["Marie Curie", "Rosalind Franklin", "Jane Goodall", "Dorothy Hodgkin"],
                correct: 0
            },
            {
                question: "Which country was the first to give women the right to vote?",
                options: ["United States", "United Kingdom", "New Zealand", "Canada"],
                correct: 2
            },
            {
                question: "Who discovered penicillin?",
                options: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Joseph Lister"],
                correct: 1
            },
            {
                question: "What was the name of the ship that brought the Pilgrims to America?",
                options: ["Santa Maria", "Mayflower", "Nina", "Victory"],
                correct: 1
            }
        ],
        hard: [
            {
                question: "Which emperor built the Taj Mahal?",
                options: ["Akbar", "Shah Jahan", "Aurangzeb", "Babur"],
                correct: 1
            },
            {
                question: "When did the Berlin Wall fall?",
                options: ["1987", "1989", "1991", "1993"],
                correct: 1
            },
            {
                question: "Who was the last Tsar of Russia?",
                options: ["Alexander II", "Nicholas II", "Peter the Great", "Ivan the Terrible"],
                correct: 1
            },
            {
                question: "Which civilization invented paper?",
                options: ["Egyptian", "Greek", "Chinese", "Roman"],
                correct: 2
            },
            {
                question: "What was the name of the first artificial satellite?",
                options: ["Explorer 1", "Sputnik 1", "Vanguard 1", "Telstar 1"],
                correct: 1
            }
        ]
    },
    programming: {
        easy: [
            {
                question: "What does HTML stand for?",
                options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
                correct: 0
            },
            {
                question: "Which language is used for web styling?",
                options: ["HTML", "Python", "CSS", "JavaScript"],
                correct: 2
            },
            {
                question: "What symbol is used for single-line comments in JavaScript?",
                options: ["//", "/*", "#", "--"],
                correct: 0
            },
            {
                question: "Which of these is a JavaScript framework?",
                options: ["Django", "Laravel", "React", "Spring"],
                correct: 2
            },
            {
                question: "What does CSS stand for?",
                options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Sheets"],
                correct: 2
            }
        ],
        medium: [
            {
                question: "What is the output of: console.log(typeof [])?",
                options: ["array", "object", "list", "undefined"],
                correct: 1
            },
            {
                question: "Which method adds an element to the end of an array?",
                options: ["push()", "pop()", "shift()", "unshift()"],
                correct: 0
            },
            {
                question: "What does API stand for?",
                options: ["Application Programming Interface", "Advanced Programming Instruction", "Automated Program Interaction", "Application Process Integration"],
                correct: 0
            },
            {
                question: "Which of these is not a programming paradigm?",
                options: ["Object-Oriented", "Functional", "Procedural", "Linear"],
                correct: 3
            },
            {
                question: "What does SQL stand for?",
                options: ["Structured Query Language", "Simple Question Language", "System Query Logic", "Structured Question Logic"],
                correct: 0
            }
        ],
        hard: [
            {
                question: "What is the time complexity of binary search?",
                options: ["O(n)", "O(n log n)", "O(log n)", "O(1)"],
                correct: 2
            },
            {
                question: "Which of these is not a JavaScript data type?",
                options: ["undefined", "boolean", "float", "symbol"],
                correct: 2
            },
            {
                question: "What is the purpose of the 'this' keyword in JavaScript?",
                options: ["Refers to the current object", "Refers to the parent object", "Refers to the global object", "Refers to the previous object"],
                correct: 0
            },
            {
                question: "Which sorting algorithm has the worst time complexity?",
                options: ["Merge Sort", "Quick Sort", "Bubble Sort", "Heap Sort"],
                correct: 2
            },
            {
                question: "What does DOM stand for?",
                options: ["Document Object Model", "Data Object Management", "Digital Output Module", "Document Output Method"],
                correct: 0
            }
        ]
    }
};

// Global variables
let currentCategory = 'general';
let currentDifficulty = 'easy';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timeSpent = [];
let timer;
let timeLeft;
let quizStarted = false;
let chart;

// DOM elements
const landingPage = document.getElementById('landing-page');
const quizPage = document.getElementById('quiz-page');
const resultsPage = document.getElementById('results-page');
const startQuizBtn = document.getElementById('start-quiz-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const timerElement = document.getElementById('timer');
const progressBar = document.getElementById('progress-bar');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitQuizBtn = document.getElementById('submit-quiz-btn');
const correctCountElement = document.getElementById('correct-count');
const incorrectCountElement = document.getElementById('incorrect-count');
const totalTimeElement = document.getElementById('total-time');
const resultsChart = document.getElementById('results-chart');
const reviewContainer = document.getElementById('review-container');
const restartQuizBtn = document.getElementById('restart-quiz-btn');

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Category selection
    document.querySelectorAll('.category-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.category-option').forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
        });
    });

    // Difficulty selection
    document.querySelectorAll('.difficulty-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.difficulty-option').forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            currentDifficulty = this.getAttribute('data-difficulty');
        });
    });

    // Start quiz button
    startQuizBtn.addEventListener('click', startQuiz);

    // Navigation buttons
    prevBtn.addEventListener('click', showPreviousQuestion);
    nextBtn.addEventListener('click', showNextQuestion);
    submitQuizBtn.addEventListener('click', submitQuiz);

    // Restart quiz button
    restartQuizBtn.addEventListener('click', restartQuiz);
});

// Start the quiz
function startQuiz() {
    // Get questions based on category and difficulty
    currentQuestions = quizQuestions[currentCategory][currentDifficulty];
    
    // Initialize user answers and time spent arrays
    userAnswers = new Array(currentQuestions.length).fill(null);
    timeSpent = new Array(currentQuestions.length).fill(0);
    
    // Hide landing page, show quiz page
    landingPage.classList.add('hidden');
    quizPage.classList.remove('hidden');
    
    // Update question count
    totalQuestionsElement.textContent = currentQuestions.length;
    
    // Start with first question
    currentQuestionIndex = 0;
    showQuestion();
    
    // Start timer for first question
    startTimer();
    
    // Update progress bar
    updateProgressBar();
}

// Display current question
function showQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Update question text
    questionText.textContent = question.question;
    
    // Update question number
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    
    // Clear options container
    optionsContainer.innerHTML = '';
    
    // Add options
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Update navigation buttons
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = false;
    
    // Show submit button on last question
    if (currentQuestionIndex === currentQuestions.length - 1) {
        nextBtn.classList.add('hidden');
        submitQuizBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        submitQuizBtn.classList.add('hidden');
    }
    
    // Update progress bar
    updateProgressBar();
}

// Select an option
function selectOption(optionIndex) {
    // Remove selected class from all options
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    document.querySelectorAll('.option')[optionIndex].classList.add('selected');
    
    // Save user's answer
    userAnswers[currentQuestionIndex] = optionIndex;
}

// Show previous question
function showPreviousQuestion() {
    // Stop current timer
    clearInterval(timer);
    
    // Save time spent on current question
    timeSpent[currentQuestionIndex] = 30 - timeLeft;
    
    // Go to previous question
    currentQuestionIndex--;
    
    // Show the question
    showQuestion();
    
    // Start timer for the new question
    startTimer();
}

// Show next question
function showNextQuestion() {
    // Stop current timer
    clearInterval(timer);
    
    // Save time spent on current question
    timeSpent[currentQuestionIndex] = 30 - timeLeft;
    
    // Go to next question
    currentQuestionIndex++;
    
    // Show the question
    showQuestion();
    
    // Start timer for the new question
    startTimer();
}

// Start the timer for current question
function startTimer() {
    timeLeft = 30;
    updateTimerDisplay();
    
    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            // Auto-submit and move to next question if available
            if (currentQuestionIndex < currentQuestions.length - 1) {
                showNextQuestion();
            } else {
                // If it's the last question, show submit button
                submitQuizBtn.classList.remove('hidden');
                nextBtn.classList.add('hidden');
            }
        }
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    timerElement.textContent = `${timeLeft}s`;
    
    // Change color when time is running out
    if (timeLeft <= 10) {
        timerElement.style.color = '#e74c3c';
        timerElement.style.backgroundColor = '#f9ebea';
    } else {
        timerElement.style.color = '#3498db';
        timerElement.style.backgroundColor = '#ebf5fb';
    }
}

// Update progress bar
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
}

// Submit the quiz
function submitQuiz() {
    // Stop timer
    clearInterval(timer);
    
    // Save time spent on last question
    timeSpent[currentQuestionIndex] = 30 - timeLeft;
    
    // Hide quiz page, show results page
    quizPage.classList.add('hidden');
    resultsPage.classList.remove('hidden');
    
    // Calculate and display results
    displayResults();
}

// Display quiz results
function displayResults() {
    let correctCount = 0;
    let incorrectCount = 0;
    let totalTime = 0;
    
    // Calculate results
    currentQuestions.forEach((question, index) => {
        totalTime += timeSpent[index];
        
        if (userAnswers[index] === question.correct) {
            correctCount++;
        } else {
            incorrectCount++;
        }
    });
    
    // Update result summary
    correctCountElement.textContent = correctCount;
    incorrectCountElement.textContent = incorrectCount;
    totalTimeElement.textContent = `${totalTime}s`;
    
    // Create chart
    createChart(correctCount, incorrectCount);
    
    // Display question review
    displayQuestionReview();
}

// Create results chart
function createChart(correctCount, incorrectCount) {
    const ctx = resultsChart.getContext('2d');
    
    // Destroy previous chart if exists
    if (chart) {
        chart.destroy();
    }
    
    chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Correct Answers', 'Incorrect Answers'],
            datasets: [{
                data: [correctCount, incorrectCount],
                backgroundColor: ['#2ecc71', '#e74c3c'],
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Quiz Results',
                    font: {
                        size: 18
                    }
                }
            }
        }
    });
}

// Display question review
function displayQuestionReview() {
    reviewContainer.innerHTML = '';
    
    currentQuestions.forEach((question, index) => {
        const reviewItem = document.createElement('div');
        const isCorrect = userAnswers[index] === question.correct;
        
        reviewItem.classList.add('review-item');
        reviewItem.classList.add(isCorrect ? 'correct' : 'incorrect');
        
        reviewItem.innerHTML = `
            <h3>Question ${index + 1}: ${question.question}</h3>
            <p>Your answer: ${userAnswers[index] !== null ? question.options[userAnswers[index]] : 'Not answered'}</p>
            <p>Correct answer: ${question.options[question.correct]}</p>
            <div class="time-info">Time spent: ${timeSpent[index]} seconds</div>
        `;
        
        reviewContainer.appendChild(reviewItem);
    });
}

// Restart the quiz
function restartQuiz() {
    // Reset variables
    currentQuestionIndex = 0;
    userAnswers = [];
    timeSpent = [];
    
    // Hide results page, show landing page
    resultsPage.classList.add('hidden');
    landingPage.classList.remove('hidden');
    
    // Reset timer display
    timerElement.textContent = '30s';
    timerElement.style.color = '#e74c3c';
    timerElement.style.backgroundColor = '#f9ebea';
    
    // Reset progress bar
    progressBar.style.width = '0%';
}
