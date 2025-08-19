let scoreHistories = JSON.parse(localStorage.getItem('scores')) || [
    {
      name: 'Lesedi',
      score: 4,
      topic: 'Sports'
    }
  ]
console.log(scoreHistories)
function renderHistory(){
  scoreHistories.forEach((scoreHistory) => {
    const {name, score, topic} = scoreHistory;

    document.querySelector('.grid').innerHTML += `
        <div class="history-grid">
            <div>${name}</div>
            <div>${score}</div>
            <div>${topic}</div>
        </div>
      
    `
  })

}
renderHistory();

  
  document.querySelector('.js-reset-button').addEventListener('click', () => {
      localStorage.clear();
      
  })
    
  