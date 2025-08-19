function shuffleQuestions(array){
  for (let i = array.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export const sportsQuestions = [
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

  export const generalKnowledgeQuestions = [
    {
      question: "What is the capital city of France?",
      options: ["Berlin", "Madrid", "Paris"],
      correctAnswer: "Paris"
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Mars", "Venus", "Jupiter"],
      correctAnswer: "Mars"
    },
    {
      question: "Who wrote the play 'Romeo and Juliet'?",
      options: ["William Shakespeare", "Mark Twain", "Charles Dickens"],
      correctAnswer: "William Shakespeare"
    },
    {
      question: "What is the largest ocean on Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean"],
      correctAnswer: "Pacific Ocean"
    },
    {
      question: "Which language has the most native speakers worldwide?",
      options: ["English", "Mandarin Chinese", "Spanish"],
      correctAnswer: "Mandarin Chinese"
    }
  ];
  
  export const animalQuestions = [
    {
      question: "What is the fastest land animal?",
      options: ["Cheetah", "Lion", "Horse"],
      correctAnswer: "Cheetah"
    },
    {
      question: "Which animal is known as the King of the Jungle?",
      options: ["Elephant", "Lion", "Tiger"],
      correctAnswer: "Lion"
    },
    {
      question: "How many legs does a spider have?",
      options: ["6", "8", "10"],
      correctAnswer: "8"
    },
    {
      question: "What mammal is capable of flight?",
      options: ["Bat", "Flying Squirrel", "Eagle"],
      correctAnswer: "Bat"
    },
    {
      question: "Which bird is known for mimicking human speech?",
      options: ["Parrot", "Crow", "Sparrow"],
      correctAnswer: "Parrot"
    }
  ];
  
  export const shuffleSports = shuffleQuestions(sportsQuestions);
  export const shuffleGeneral = shuffleQuestions(generalKnowledgeQuestions);
  export const shuffleAnimals = shuffleQuestions(animalQuestions);