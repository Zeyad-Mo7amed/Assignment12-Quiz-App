


import { allQuestions } from "./index.js";
import { quiz } from "./index.js";
import Quiz from "./quiz.js";
import { questionsNumber } from "./index.js";
let progressPercent = 0;





export default class Question {
  constructor(index) {
    this.index = index;
    this.name = quiz.name;
    this.category = allQuestions[this.index].category;
    this.questionLength = allQuestions.length;
    this.question = allQuestions[this.index].question;
    this.incorrectAnswers = allQuestions[this.index].incorrect_answers;
    this.correctAnswer = allQuestions[this.index].correct_answer;
    this.allAnswers = [...this.incorrectAnswers, this.correctAnswer].sort();
    this.answered = false;
    this.timeLeft = 15;
    this.timerInterval = null;
  }

  startTimer() {
    const timerElement = document.querySelector(".timer-value");
    if (!timerElement) return;
    this.timeLeft = 15;
    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      timerElement.innerHTML = this.timeLeft;
      if (this.timeLeft <= 5) {
        document.querySelector(".stat-badge.timer").classList.add("warning");
      }
      if (this.timeLeft <= 0) {
        clearInterval(this.timerInterval);
        this.timeOut();
      }
    }, 1000);
  }

  displayQuestion() {  
    progressPercent = ((this.index + 1) / this.questionLength) * 100;
    document.getElementById("questionsContainer").innerHTML = `

        <div class="game-card question-card">
      
      <div class="xp-bar-container">
        <div class="xp-bar-header">
          <span class="xp-label"><i class="fa-solid fa-bolt"></i> Progress</span>
          <span class="xp-value">Question ${this.index + 1}/${
      this.questionLength
    }</span>
        </div>
        <div class="xp-bar">
          <div class="xp-bar-fill" style="width: ${progressPercent}%"></div>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat-badge category">
          <i class="fa-solid fa-bookmark"></i>
          <span>${this.category}</span>
        </div>
        <div id="difficulty-badge" class="stat-badge difficulty ${
          quiz.difficulty == "easy"
            ? "easy"
            : quiz.difficulty == "medium"
            ? "medium"
            : "hard"
        }">
          <i id='difficulty-icon' class="fa-solid ${this.getDifficultyIconClass()}"></i>
          <span>${quiz.difficulty}</span>
        </div>
        <div class="stat-badge timer">
          <i class="fa-solid fa-stopwatch"></i>
          <span class="timer-value">15</span>s
        </div>
        <div class="stat-badge counter">
          <i class="fa-solid fa-gamepad"></i>
          <span>${this.index + 1}/${this.questionLength}</span>
        </div>
      </div>

      <h2 class="question-text">${this.question}</h2>

      <div class="answers-grid">

        ${this.allAnswers
          .map((choice, index) => {
            return `
            <button class="answer-btn" data-answer="${choice}">
              <span class="answer-key">${index + 1}</span>
              <span class="answer-text">${choice}</span>
            </button>
          `;
          })
          .join("")}

      </div>

      <p class="keyboard-hint">
        <i class="fa-regular fa-keyboard"></i> Press 1-4 to select
      </p>

      <div class="score-panel">
        <div class="score-item">
          <div class="score-item-label">Score</div>
          <div class="score-item-value">${quiz.score}</div>
        </div>
      </div>
    </div>
    
    `;
    let answerButtons = document.querySelectorAll(".answer-btn");
    answerButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        this.checkAnswer(e.target);
      });
    });

    this.startTimer();
  }

  getDifficultyIconClass() {
    if (quiz.difficulty === "easy") {
      return "fa-face-smile";
    } else if (quiz.difficulty === "medium") {
      return "fa-face-meh";
    } else if (quiz.difficulty === "hard") {
      return "fa-skull";
    }
  }

  checkAnswer(choiceElement) {
    if (this.answered) return;
    clearInterval(this.timerInterval);
    console.log(choiceElement);
    if (
      choiceElement.querySelector(".answer-text").innerHTML ===
      this.correctAnswer
    ) {
      console.log("correct");
      choiceElement.classList.add("correct");
      quiz.score++;
      console.log(quiz.score);
    } else {
      console.log("wrong");
      choiceElement.classList.add("wrong");
      this.allAnswers.forEach((answer) => {
        const button = document.querySelector(
          `.answer-btn[data-answer="${answer}"]`
        );
        if (button && answer === this.correctAnswer) {
          button.classList.add("correct");
        }
      });
    }
    this.answered = true;
    this.index++;
    this.animateQuestion(choiceElement);
    setTimeout(() => {
      this.nextQuestion();
    }, 1500);
  }

  timeOut() {
    if (this.answered) return;

    this.answered = true;

    this.allAnswers.forEach((answer) => {
      const button = document.querySelector(
        `.answer-btn[data-answer="${answer}"]`
      );

      if (button && answer === this.correctAnswer) {
        button.classList.add("correct");
      }
    });

    this.index++;
    setTimeout(() => {
      this.nextQuestion();
    }, 1500);
  }

  saveResult() {
    const result = {
      name: quiz.name,
      category: quiz.category,
      difficulty: quiz.difficulty,
      score: quiz.score,
      total: allQuestions.length,
      percentage: Math.round((quiz.score / allQuestions.length) * 100),
      date: new Date().toLocaleDateString(),
    };
    let results = JSON.parse(localStorage.getItem("quizResults")) || [];
    results.push(result);
    localStorage.setItem("quizResults", JSON.stringify(results));
    console.log("Saved Results:", results);
  }


  nextQuestion() {
    if (this.index < allQuestions.length) {
      let newQuestion = new Question(this.index);
      newQuestion.displayQuestion();
    } else {
      this.saveResult();
      let results = JSON.parse(localStorage.getItem("quizResults")) || [];
      results.sort((a, b) => b.percentage - a.percentage);

      let resultsHTML = results.map((res, idx) => {
        return `

          <li class="leaderboard-item gold">
            <span class="leaderboard-rank">#${idx + 1}</span>
            <span class="leaderboard-name">${res.name}</span>
            <span class="leaderboard-score">${res.percentage}%</span>
          </li>

        `;
      });
      console.log(results);

      let res = (document.getElementById("questionsContainer").innerHTML = `
            <div class="game-card results-card">
      <h2 class="results-title">Quiz Complete!</h2>
      <p class="results-score-display">${quiz.score}/${allQuestions.length}</p>
      <p class="results-percentage">${(
        (quiz.score / allQuestions.length) *
        100
      ).toFixed(0)}% Accuracy</p>
      
      <div class="new-record-badge">
        <i class="fa-solid fa-star"></i> New High Score!
      </div>
      
      <div class="leaderboard">
        <h4 class="leaderboard-title">
          <i class="fa-solid fa-trophy"></i> Leaderboard
        </h4>
        <ul class="leaderboard-list">
          ${resultsHTML}
        </ul>
      </div>
      
      <div class="action-buttons">
        <button id='reload' class="btn-restart">
          <i class="fa-solid fa-rotate-right"></i> Play Again
        </button>
      </div>
    </div>
      `);
      document.getElementById("reload").addEventListener("click", () => {
        window.location.reload();
      });
    }
  }
}