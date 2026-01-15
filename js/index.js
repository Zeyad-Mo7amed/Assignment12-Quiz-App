
import Quiz from "./quiz.js";
const playerName = document.getElementById("playerName");
const categorySelect = document.getElementById("categoryMenu");
const difficultyOptions = document.getElementById("difficultyOptions");
export const questionsNumber = document.getElementById("questionsNumber");
const startQuiz = document.getElementById("startQuiz");
const quizOptions = document.getElementById("quizOptions");
import Question from "./question.js";
const questionsNumberError = document.getElementById("questionsNumberError");
const regularNamber = /^(?:[1-9]|[1-4][0-9]|50)$/;


export let allQuestions;
export let quiz;
startQuiz.addEventListener("click", async () => {
  document.querySelector(".loading-overlay").classList.remove("hidden");
  questionsNumberError.classList.add("hidden");
  if (!regularNamber.test(questionsNumber.value)) {
    questionsNumberError.classList.remove("hidden");
    setTimeout(() => {
      questionsNumberError.classList.add("hidden");
    }, 3000);
    return;
  }

  quizOptions.classList.add("hidden");
  quiz = new Quiz(
    playerName.value,
    categorySelect.value,
    difficultyOptions.value,
    questionsNumber.value
  );
  allQuestions = await quiz.getQuiz();
  
  let QuestionInstance = new Question(0);
  QuestionInstance.displayQuestion();
});
