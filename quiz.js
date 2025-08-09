const sportsQuestions = [
  {
    question: "Who has won the most Grand Slam titles in tennis history?",
    options: ["Rafael Nadal", "Roger Federer", "Novak Djokovic"],
    correctAnswer: "Novak Djokovic"
  },
  {
    question: "Which country has won the most FIFA World Cups?",
    options: ["Germany", "Brazil", "Italy"],
    correctAnswer: "Brazil"
  },
  {
    question: "In what sport would you perform a slam dunk?",
    options: ["Basketball", "Volleyball", "Tennis"],
    correctAnswer: "Basketball"
  },
  {
    question: "Who holds the record for the most Olympic gold medals?",
    options: ["Usain Bolt", "Michael Phelps", "Simone Biles"],
    correctAnswer: "Michael Phelps"
  },
  {
    question: "What is the national sport of Japan?",
    options: ["Karate", "Sumo Wrestling", "Judo"],
    correctAnswer: "Sumo Wrestling"
  }
];

let currentQuestionIndex = 0;
let score = 0;
function renderQuiz() {
  const element = document.querySelector('.topic-container');
  const elements = document.querySelector('.quiz-container');

  document.querySelector('.js-sports').addEventListener('click', () => {
    element.style.display = 'none';
    elements.style.display = 'flex';
    showQuestion();
  });
}

function showQuestion() {
  const { question, options, correctAnswer } = sportsQuestions[currentQuestionIndex];

  
  document.querySelector('.quiz-container').innerHTML = `
    <span>Topic: Sports</span>
    <span>QUESTION ${currentQuestionIndex + 1}</span>
    <span>${question}</span>
    ${options.map(option => `<button class="option js-option">${option}</button>`).join('')}
    <span class="verdict js-verdict><span>
  `;

  document.querySelectorAll('.js-option').forEach(button => {
    button.addEventListener('click', () => {
    
      if (button.innerHTML === correctAnswer) {
        score++;
        
      } else {
        console.log('no match');
        
      }
     
      currentQuestionIndex++;
      if (currentQuestionIndex < sportsQuestions.length) {
        showQuestion();
      } else {
        document.querySelector('.quiz-container').innerHTML = `
        <span>Quiz complete!</span>
        <span>Score: ${score}<span>
        `;
      }
    });
  });
}

function checkAnswer() {
  setTimeout((button) => {
   
    button.style.backgroundColor = 'green'
  }, 2000);
}



renderQuiz();
