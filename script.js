let questions = [];
let currentQuestionIndex = 0;
let score = 0;

async function loadQuestions() {
  const res = await fetch('questions.json');
  questions = await res.json();
  showQuestion();
}

function showQuestion() {
  const container = document.getElementById('quiz-container');
  container.innerHTML = '';

  if (currentQuestionIndex >= questions.length) {
    document.getElementById('result').innerText = `Exam Finished! Score: ${score}/${questions.length}`;
    document.getElementById('next-btn').style.display = 'none';
    return;
  }

  const q = questions[currentQuestionIndex];
  const qElem = document.createElement('h2');
  qElem.textContent = q.question;
  container.appendChild(qElem);

  q.options.forEach(opt => {
    const btn = document.createElement('div');
    btn.classList.add('option');
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(btn, q.answer);
    container.appendChild(btn);
  });
}

function selectAnswer(btn, correctAnswer) {
  const options = document.querySelectorAll('.option');
  options.forEach(o => o.style.pointerEvents = 'none');

  if (btn.textContent === correctAnswer) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    options.forEach(o => {
      if (o.textContent === correctAnswer) {
        o.classList.add('correct');
      }
    });
  }
}

document.getElementById('next-btn').addEventListener('click', () => {
  currentQuestionIndex++;
  showQuestion();
});

loadQuestions();
