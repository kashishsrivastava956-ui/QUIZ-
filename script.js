const questions = [
  { 
    question: "HTML ka full form kya hai?", 
    options: ["Hyper Text Markup Language", "High Tech Machine Learning", "Home Tool Markup Language"], 
    answer: 0 
  },
  { 
    question: "CSS ka use kis liye hota hai?", 
    options: ["Styling", "Logic", "Database"], 
    answer: 0 
  }
];

let currentIndex = 0;
let score = 0;

function showQuestion() {
  document.getElementById("question").innerText = questions[currentIndex].question;
  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  questions[currentIndex].options.forEach((opt, i) => {
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(i);
    optionsDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === questions[currentIndex].answer) {
    score++;
  }
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    document.getElementById("score").innerText = "Your Score: " + score;
  }
}

document.getElementById("next-btn").onclick = showQuestion;
showQuestion();
