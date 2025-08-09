import { sportsQuestions } from "./questions.js";


const scoreHistory = JSON.parse(localStorage.getItem('scores')) || [
  {
    name: 'Lesedi',
    score: 4,
    topic: 'Sports'
  }
]
console.log(scoreHistory);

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
    element.style.display = 'none';
    elements.style.display = 'flex';
    showQuestion();
  });
}

function showQuestion() {
  const { question, options, correctAnswer } = sportsQuestions[currentQuestionIndex];
  const name = playerNameElement.value;
  const topic = 'Sports';

  document.querySelector('.quiz-container').innerHTML = `
    <span>Topic: ${topic}</span>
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
        saveScore(name, score, topic);
        
      }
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
