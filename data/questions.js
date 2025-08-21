function shuffleQuestions(array){
  for (let i = array.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

const sportsQuestions = [
  {
    question: "Which country won the first FIFA World Cup?",
    options: ["Brazil", "Germany", "Uruguay", "Argentina"],
    answer: "Uruguay"
  },
  {
    question: "How many players are there in a soccer team on the field?",
    options: ["9", "10", "11", "12"],
    answer: "11"
  },
  {
    question: "In which sport is the term 'love' used?",
    options: ["Cricket", "Tennis", "Basketball", "Golf"],
    answer: "Tennis"
  },
  {
    question: "Which country has won the most Olympic medals?",
    options: ["USA", "China", "Russia", "Germany"],
    answer: "USA"
  },
  {
    question: "How long is a marathon?",
    options: ["21 km", "30 km", "42.2 km", "50 km"],
    answer: "42.2 km"
  },
  {
    question: "Which sport is known as the 'gentleman's game'?",
    options: ["Tennis", "Rugby", "Cricket", "Golf"],
    answer: "Cricket"
  },
  {
    question: "Which sport is Michael Jordan famous for?",
    options: ["Soccer", "Basketball", "Baseball", "Tennis"],
    answer: "Basketball"
  },
  {
    question: "What is the national sport of Japan?",
    options: ["Karate", "Sumo Wrestling", "Baseball", "Judo"],
    answer: "Sumo Wrestling"
  },
  {
    question: "In which sport do teams compete for the Stanley Cup?",
    options: ["Basketball", "Ice Hockey", "Rugby", "Baseball"],
    answer: "Ice Hockey"
  },
  {
    question: "Which country has won the most FIFA World Cups?",
    options: ["Germany", "Argentina", "Brazil", "Italy"],
    answer: "Brazil"
  },
  {
    question: "How many rings are on the Olympic flag?",
    options: ["4", "5", "6", "7"],
    answer: "5"
  },
  {
    question: "Which sport is associated with Wimbledon?",
    options: ["Tennis", "Cricket", "Golf", "Rugby"],
    answer: "Tennis"
  },
  {
    question: "Which country invented basketball?",
    options: ["USA", "Canada", "England", "Australia"],
    answer: "USA"
  },
  {
    question: "Which sport uses a shuttlecock?",
    options: ["Tennis", "Badminton", "Squash", "Volleyball"],
    answer: "Badminton"
  },
  {
    question: "Who has won the most Olympic gold medals?",
    options: ["Usain Bolt", "Michael Phelps", "Simone Biles", "Carl Lewis"],
    answer: "Michael Phelps"
  },
  {
    question: "How many players are there in a rugby union team?",
    options: ["13", "15", "16", "11"],
    answer: "15"
  },
  {
    question: "What is the maximum score in a single frame of snooker?",
    options: ["137", "141", "147", "150"],
    answer: "147"
  },
  {
    question: "Which sport uses the term 'home run'?",
    options: ["Cricket", "Baseball", "Softball", "Rugby"],
    answer: "Baseball"
  },
  {
    question: "Which sport is Tiger Woods famous for?",
    options: ["Golf", "Tennis", "Baseball", "Basketball"],
    answer: "Golf"
  },
  {
    question: "Which sport is played at Lord’s Cricket Ground?",
    options: ["Tennis", "Soccer", "Cricket", "Rugby"],
    answer: "Cricket"
  },
  {
    question: "Which African country won the AFCON in 2012?",
    options: ["Nigeria", "Zambia", "Egypt", "Cameroon"],
    answer: "Zambia"
  },
  {
    question: "Which sport is played on a diamond-shaped field?",
    options: ["Baseball", "Softball", "Rugby", "Hockey"],
    answer: "Baseball"
  },
  {
    question: "Which sport includes pommel horse and rings?",
    options: ["Athletics", "Gymnastics", "Wrestling", "Boxing"],
    answer: "Gymnastics"
  },
  {
    question: "Who is known as 'The Lightning Bolt'?",
    options: ["Michael Johnson", "Usain Bolt", "Tyson Gay", "Mo Farah"],
    answer: "Usain Bolt"
  },
  {
    question: "Which country hosted the 2016 Olympics?",
    options: ["China", "Brazil", "UK", "Japan"],
    answer: "Brazil"
  },
  {
    question: "Which sport is known as the 'king of sports'?",
    options: ["Tennis", "Soccer", "Cricket", "Basketball"],
    answer: "Soccer"
  },
  {
    question: "In which sport is the Davis Cup awarded?",
    options: ["Tennis", "Badminton", "Squash", "Golf"],
    answer: "Tennis"
  },
  {
    question: "Which sport has the positions 'pitcher' and 'catcher'?",
    options: ["Rugby", "Cricket", "Baseball", "Softball"],
    answer: "Baseball"
  },
  {
    question: "Which sport uses a bow and arrow?",
    options: ["Shooting", "Fencing", "Archery", "Hunting"],
    answer: "Archery"
  },
  {
    question: "Which country has hosted the most FIFA World Cups?",
    options: ["Italy", "Brazil", "Germany", "Mexico"],
    answer: "Mexico"
  },
  {
    question: "In basketball, how many points is a free throw worth?",
    options: ["1", "2", "3", "4"],
    answer: "1"
  },
  {
    question: "Which sport features a scrum?",
    options: ["Cricket", "Hockey", "Rugby", "Soccer"],
    answer: "Rugby"
  },
  {
    question: "What is the national sport of Canada?",
    options: ["Soccer", "Ice Hockey", "Lacrosse", "Basketball"],
    answer: "Lacrosse"
  },
  {
    question: "In which sport can you score a hat-trick?",
    options: ["Cricket", "Soccer", "Hockey", "All of the above"],
    answer: "All of the above"
  },
  {
    question: "Which country won the 2019 Rugby World Cup?",
    options: ["England", "South Africa", "New Zealand", "Australia"],
    answer: "South Africa"
  },
  {
    question: "In which sport is the Tour de France held?",
    options: ["Running", "Cycling", "Skiing", "Swimming"],
    answer: "Cycling"
  },
  {
    question: "Which sport has the Grand Slam tournaments?",
    options: ["Tennis", "Golf", "Squash", "Cricket"],
    answer: "Tennis"
  },
  {
    question: "In cricket, how many runs is a century?",
    options: ["50", "100", "150", "200"],
    answer: "100"
  },
  {
    question: "Which country hosted the 2010 FIFA World Cup?",
    options: ["Germany", "South Africa", "Brazil", "France"],
    answer: "South Africa"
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
  
  const animalQuestions = [
    {
      question: "What is the fastest land animal?",
      options: ["Cheetah", "Lion", "Horse", "Leopard"],
      answer: "Cheetah"
    },
    {
      question: "Which mammal lays eggs?",
      options: ["Platypus", "Bat", "Whale", "Kangaroo"],
      answer: "Platypus"
    },
    {
      question: "What is the largest mammal in the world?",
      options: ["Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
      answer: "Blue Whale"
    },
    {
      question: "Which bird can fly backwards?",
      options: ["Hummingbird", "Eagle", "Sparrow", "Owl"],
      answer: "Hummingbird"
    },
    {
      question: "How many legs does a lobster have?",
      options: ["6", "8", "10", "12"],
      answer: "10"
    },
    {
      question: "What is a group of lions called?",
      options: ["Herd", "Pride", "Pack", "Troop"],
      answer: "Pride"
    },
    {
      question: "Which animal has the longest lifespan?",
      options: ["Bowhead Whale", "Elephant", "Tortoise", "Shark"],
      answer: "Bowhead Whale"
    },
    {
      question: "What is the only flying mammal?",
      options: ["Bat", "Flying Squirrel", "Sugar Glider", "None"],
      answer: "Bat"
    },
    {
      question: "Which animal is known as the ‘ship of the desert’?",
      options: ["Horse", "Camel", "Donkey", "Elephant"],
      answer: "Camel"
    },
    {
      question: "Which animal has black and white stripes?",
      options: ["Zebra", "Tiger", "Panda", "Okapi"],
      answer: "Zebra"
    },
    {
      question: "What is the tallest animal?",
      options: ["Elephant", "Ostrich", "Giraffe", "Horse"],
      answer: "Giraffe"
    },
    {
      question: "Which insect produces honey?",
      options: ["Bee", "Ant", "Wasp", "Butterfly"],
      answer: "Bee"
    },
    {
      question: "Which animal is the king of the jungle?",
      options: ["Tiger", "Lion", "Leopard", "Jaguar"],
      answer: "Lion"
    },
    {
      question: "What do you call a baby kangaroo?",
      options: ["Cub", "Joey", "Calf", "Kid"],
      answer: "Joey"
    },
    {
      question: "Which bird is a universal symbol of peace?",
      options: ["Dove", "Crow", "Swan", "Eagle"],
      answer: "Dove"
    },
    {
      question: "Which animal is known for changing its color?",
      options: ["Chameleon", "Frog", "Lizard", "Octopus"],
      answer: "Chameleon"
    },
    {
      question: "What is the largest land animal?",
      options: ["Rhino", "Giraffe", "African Elephant", "Hippo"],
      answer: "African Elephant"
    },
    {
      question: "Which sea creature has eight arms?",
      options: ["Squid", "Octopus", "Starfish", "Crab"],
      answer: "Octopus"
    },
    {
      question: "Which animal sleeps standing up?",
      options: ["Horse", "Cat", "Elephant", "Kangaroo"],
      answer: "Horse"
    },
    {
      question: "What is a group of fish called?",
      options: ["Pack", "School", "Swarm", "Flock"],
      answer: "School"
    },
    {
      question: "Which animal can live without water the longest?",
      options: ["Camel", "Tortoise", "Snake", "Rat"],
      answer: "Camel"
    },
    {
      question: "What is the slowest animal?",
      options: ["Snail", "Sloth", "Turtle", "Koala"],
      answer: "Sloth"
    },
    {
      question: "Which animal is known to laugh?",
      options: ["Hyena", "Monkey", "Parrot", "Dolphin"],
      answer: "Hyena"
    },
    {
      question: "What is the national bird of the USA?",
      options: ["Eagle", "Owl", "Swan", "Hawk"],
      answer: "Eagle"
    },
    {
      question: "Which sea creature is the largest?",
      options: ["Blue Whale", "Shark", "Giant Squid", "Orca"],
      answer: "Blue Whale"
    },
    {
      question: "Which animal is the symbol of WWF?",
      options: ["Tiger", "Panda", "Elephant", "Koala"],
      answer: "Panda"
    },
    {
      question: "Which bird is the fastest in flight?",
      options: ["Falcon", "Eagle", "Ostrich", "Hawk"],
      answer: "Falcon"
    },
    {
      question: "Which animal has the longest neck?",
      options: ["Giraffe", "Ostrich", "Camel", "Llama"],
      answer: "Giraffe"
    },
    {
      question: "Which animal can regrow its limbs?",
      options: ["Starfish", "Crab", "Lizard", "Octopus"],
      answer: "Starfish"
    },
    {
      question: "Which animal has the largest brain?",
      options: ["Dolphin", "Blue Whale", "Elephant", "Sperm Whale"],
      answer: "Sperm Whale"
    },
    {
      question: "Which animal has the strongest bite?",
      options: ["Crocodile", "Shark", "Lion", "Hippo"],
      answer: "Crocodile"
    },
    {
      question: "Which mammal can hold its breath the longest?",
      options: ["Dolphin", "Sperm Whale", "Seal", "Walrus"],
      answer: "Sperm Whale"
    },
    {
      question: "Which animal is known as man’s best friend?",
      options: ["Cat", "Dog", "Horse", "Rabbit"],
      answer: "Dog"
    },
    {
      question: "Which animal is the largest reptile?",
      options: ["Komodo Dragon", "Crocodile", "Iguana", "Alligator"],
      answer: "Crocodile"
    },
    {
      question: "Which animal never sleeps?",
      options: ["Shark", "Dolphin", "Bullfrog", "Owl"],
      answer: "Bullfrog"
    },
    {
      question: "Which bird has the largest wingspan?",
      options: ["Albatross", "Eagle", "Condor", "Pelican"],
      answer: "Albatross"
    },
    {
      question: "What is a group of wolves called?",
      options: ["Pack", "Troop", "Pride", "Clan"],
      answer: "Pack"
    },
    {
      question: "Which animal has fingerprints like humans?",
      options: ["Gorilla", "Chimpanzee", "Koala", "Monkey"],
      answer: "Koala"
    },
    {
      question: "Which insect has the shortest lifespan?",
      options: ["Mosquito", "Mayfly", "Fruit Fly", "Moth"],
      answer: "Mayfly"
    }
  ];
  
  
  
  export const shuffleSports = shuffleQuestions(sportsQuestions);
  export const shuffleGeneral = shuffleQuestions(generalKnowledgeQuestions);
  export const shuffleAnimals = shuffleQuestions(animalQuestions);