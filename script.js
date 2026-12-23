const greetingEl = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");

const submitQuizBtn = document.getElementById("submitQuizBtn");
const quizResult = document.getElementById("quizResult");

greetBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (name === "") {
    greetingEl.textContent = "გამარჯობა, სტუმარო!";
  } else {
    greetingEl.textContent = `გამარჯობა, ${name}!`;
  }
});

submitQuizBtn.addEventListener("click", () => {
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const q3 = document.querySelector('input[name="q3"]:checked');

  if (!q1 || !q2 || !q3) {
    quizResult.textContent = "გთხოვ, სამივე კითხვას უპასუხო.";
    return;
  }

  let score = 0;
  if (q1.value === "false") score += 34;
  if (q2.value === "true") score += 33;
  if (q3.value === "yes") score += 33;

  let verdict = "";
  if (score < 0 || score > 100) {
    verdict = "არასწორი ქულა";
  } else if (score >= 90) {
    verdict = "შესანიშნავი (A)";
  } else if (score >= 70) {
    verdict = "კარგი (B)";
  } else if (score >= 50) {
    verdict = "ჩათვლილია (C)";
  } else {
    verdict = "ვერ ჩააბარე, სცადე თავიდან";
  }

  quizResult.textContent = `ქულა: ${score}/100 — ${verdict}`;
});quizResult.classList.remove("pass", "mid", "fail");
if (score >= 70) {
  quizResult.classList.add("pass");
} else if (score >= 50) {
  quizResult.classList.add("mid");
} else {
  quizResult.classList.add("fail");
}const resetQuizBtn = document.getElementById("resetQuizBtn");

resetQuizBtn.addEventListener("click", () => {
  document
    .querySelectorAll('input[type="radio"]')
    .forEach((input) => (input.checked = false));
  quizResult.textContent = "";
  quizResult.classList.remove("pass", "mid", "fail");
});