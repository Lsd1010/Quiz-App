import { sportsQuestions, generalKnowledgeQuestions, animalQuestions } from "./questions.js";


const scoreHistory = JSON.parse(localStorage.getItem('scores')) || [
  {
    name: 'Lesedi',
    score: 4,
    topic: 'Sports'
  }
]
console.log(scoreHistory);
let currentQuestions = [];
let currentTopic = '';
let currentQuestionIndex = 0;
let score = 0;

let playerNameElement = document.querySelector('.js-player-name');
function renderQuiz() {
  const element = document.querySelector('.topic-container');
  const elements = document.querySelector('.quiz-container');
  const first = document.querySelector('.name-container')
  
document.querySelector('.js-next-button').addEventListener('click', () => {
  let playerName = playerNameElement.value;
  
  if (playerName === ""){
    alert('Enter a name');
  }else{
    first.style.display = 'none';
    element.style.display = 'flex';
  }
})
document.querySelector('.js-sports').addEventListener('click', () => {
  currentQuestions = sportsQuestions;
  currentTopic = 'Sports';
  currentQuestionIndex = 0;
  score = 0;

  element.style.display = 'none';
  elements.style.display = 'flex';

  showQuestion();
});

document.querySelector('.js-general').addEventListener('click', () => {
  currentQuestions = generalKnowledgeQuestions;
  currentTopic = 'General Knowledge';
  currentQuestionIndex = 0;
  score = 0;

  element.style.display = 'none';
  elements.style.display = 'flex';

  showQuestion();
});

document.querySelector('.js-animals').addEventListener('click', () => {
  currentQuestions = animalQuestions;
  currentTopic = 'Animals';
  currentQuestionIndex = 0;
  score = 0;

  element.style.display = 'none';
  elements.style.display = 'flex';

  showQuestion();
});

}


function showQuestion() {
  const { question, options, correctAnswer } = currentQuestions[currentQuestionIndex];
  const name = playerNameElement.value;

  document.querySelector('.quiz-container').innerHTML = `
    <span>Topic: ${currentTopic}</span>
    <span>QUESTION ${currentQuestionIndex + 1}</span>
    <span>${question}</span>
    ${options.map(option => `<button class="option js-option">${option}</button>`).join('')}
    <span class="verdict js-correct" style="display:none;">Correct</span>
    <span class="verdict js-inCorrect" style="display:none;">Incorrect</span>
  `;

  document.querySelectorAll('.js-option').forEach(button => {
    button.addEventListener('click', () => {
      const correctElem = document.querySelector('.js-correct');
      const incorrectElem = document.querySelector('.js-inCorrect');

      if (button.innerHTML === correctAnswer) {
        score++;
        correctElem.style.display = 'inline';
        incorrectElem.style.display = 'none';
      } else {
        correctElem.style.display = 'none';
        incorrectElem.style.display = 'inline';
      }

      currentQuestionIndex++;

      setTimeout(() => {
        if (currentQuestionIndex < currentQuestions.length) {
          showQuestion();
        } else {
          document.querySelector('.quiz-container').innerHTML = `
            <span>Quiz complete!</span>
            <span>Score: ${score}</span>
          `;
          saveScore(name, score, currentTopic);
        }
      }, 1000); // delay to show verdict before next question
    });
  });
}


function saveScore(name, score, topic){
  scoreHistory.push({
    name,
    score,
    topic
  });
  localStorage.setItem('scores', JSON.stringify(scoreHistory))
}
function checkAnswer() {
  setTimeout((button) => {
   
    button.style.backgroundColor = 'green'
  }, 2000);
}



renderQuiz();
