import { shuffleAnimals, shuffleGeneral, shuffleSports } from "../data/questions.js";


const scoreHistory = JSON.parse(localStorage.getItem('scores')) || [
  {
    name: 'Lesedi',
    score: 4,
    topic: 'Sports'
  }
]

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
          currentQuestions = shuffleSports;
          currentTopic = 'Sports';
          currentQuestionIndex = 0;
          score = 0;

          element.style.display = 'none';
          elements.style.display = 'flex';

          showQuestion();
    });

    document.querySelector('.js-general').addEventListener('click', () => {
          currentQuestions = shuffleGeneral;
          currentTopic = 'General Knowledge';
          currentQuestionIndex = 0;
          score = 0;

          element.style.display = 'none';
          elements.style.display = 'flex';

          showQuestion();
    });

    document.querySelector('.js-animals').addEventListener('click', () => {
          currentQuestions = shuffleAnimals;
          currentTopic = 'Animals';
          currentQuestionIndex = 0;
          score = 0;

          element.style.display = 'none';
          elements.style.display = 'flex';

          showQuestion();
    });

}

let selectedbtn = null;

function selectButton(button){
    selectedbtn = button;

    document.querySelectorAll('.js-option').forEach(btn => {
      if (btn !== button){
        btn.disabled= true;
      }
    })
    
}


  
function countDown(count){
    let intervalId = setInterval(() => {
      count--;
      document.querySelector('.js-countdown').innerHTML = count;
    if (count < 1){
      clearInterval(intervalId)
      currentQuestionIndex++;
      showQuestion(); 
      
      } 
    }, 1000)
}
    
function showQuestion() {
    const { question, options, correctAnswer } = currentQuestions[currentQuestionIndex];
    const name = playerNameElement.value;
    let count = 3;
    document.querySelector('.quiz-container').innerHTML = `
    <div class="countdown js-countdown">3</div>
      <span>Topic: ${currentTopic}</span>
      <span>QUESTION ${currentQuestionIndex + 1}</span>
      <span>${question}</span>
      ${options.map(option => `<button class="option js-option">${option}</button>`).join('')}
      <span class="verdict js-correct" style="display:none;">Correct</span>
      <span class="verdict js-inCorrect" style="display:none;">Incorrect</span>
    `;

  
  
    countDown(count);
    document.querySelectorAll('.js-option').forEach(button => {
      setTimeout(() => {
        if (button.innerHTML === correctAnswer){
          button.style.backgroundColor = 'green';
          
        }
      }, 3000)

    button.addEventListener('click', () => {
      selectedbtn = button;
      document.querySelectorAll('.js-option').forEach(btn => {
          if(btn !== selectedbtn){
            btn.disabled = true;
          }
      })
    
     const correct = button.innerHTML === correctAnswer;
    
      if (correct) {
        score++;
        button.style.backgroundColor = 'green';
       
      } else {
        button.style.backgroundColor = 'red'; 
      }
      
      

     // currentQuestionIndex++;
      
      setTimeout(() => {
        if (currentQuestionIndex < currentQuestions.length) {
          
        } else {
          document.querySelector('.quiz-container').innerHTML = `
            <span>Quiz complete!</span>
            <span>Score: ${score}</span>
            <button class="restart" onClick="location.href = 'quiz.html'">Play Again</button>
            <button class="home" onClick="location.href = 'index.html'">Home</button>
          `;
          saveScore(name, score, currentTopic);
        }
      }, 3000); // delay to show verdict before next question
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

renderQuiz();
