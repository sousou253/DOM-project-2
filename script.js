
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language",
    ],
    correct: 0, 
  },
  {
    question: "Which method is used to select an element by its ID in JavaScript?",
    answers: [
      "document.querySelectorAll()",
      "document.getElementById()",
      "document.getElementsByClassName()",
      "document.getElementByTag()",
    ],
    correct: 1,
  },
  {
    question: "Which event occurs when the user clicks on an HTML element?",
    answers: [
      "onmouseover",
      "onchange",
      "onclick",
      "onload",
    ],
    correct: 2,
  },
  {
    question: "How do you add a CSS class to an element using JavaScript?",
    answers: [
      "element.classList.add('selected')",
      "element.style.add('selected')",
      "element.addClass('selected')",
      "element.className.push('selected')",
    ],
    correct: 0,
  },
  {
    question: "What does DOM stand for?",
    answers: [
      "Data Object Management",
      "Document Object Model",
      "Digital Ordinance Model",
      "Desktop Oriented Mode",
    ],
    correct: 1,
  },
];

const questionNumberEl = document.querySelector(".question-number");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next");


let currentQuestionIndex = 0;
let score = 0;
let selectedAnswerIndex = null;

function loadQuestion() {
  answersEl.innerHTML = "";
  selectedAnswerIndex = null;

  const currentQuestion = questions[currentQuestionIndex];

  
  questionNumberEl.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionEl.textContent = currentQuestion.question;
  scoreEl.textContent = `Score: ${score}`;

  if (currentQuestionIndex === questions.length - 1) {
    nextBtn.textContent = "Finish";
  } else {
    nextBtn.textContent = "Next";
  }

  
  currentQuestion.answers.forEach((answerText, index) => {
    const button = document.createElement("button");
    button.classList.add("answer");
    button.textContent = answerText;

    button.addEventListener("click", () => selectAnswer(button, index));

    answersEl.appendChild(button);
  });
}


function selectAnswer(clickedButton, index) {
  
  const allButtons = answersEl.querySelectorAll(".answer");
  allButtons.forEach((btn) => btn.classList.remove("selected"));


  clickedButton.classList.add("selected");

   
  selectedAnswerIndex = index;
}

nextBtn.addEventListener("click", () => {
 
  if (selectedAnswerIndex === null) {
    alert("Please select an answer first!");
    return;
  }

 
  if (selectedAnswerIndex === questions[currentQuestionIndex].correct) {
    score++;
  }

  currentQuestionIndex++;

 
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showFinalScore();
  }
});

function showFinalScore() {
  questionNumberEl.textContent = "Completed";
  questionEl.textContent = `Quiz Finished! Your final score is ${score} out of ${questions.length}.`;
  answersEl.innerHTML = "";
  scoreEl.textContent = `Final Score: ${score} / ${questions.length}`;

  
  nextBtn.textContent = "Restart";
  nextBtn.onclick = restartQuiz;
}

function restartQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.onclick = null; 
  loadQuestion();
}

loadQuestion();