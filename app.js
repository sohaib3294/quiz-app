// UI layer: renders screens and wires events. All scoring/session rules live
// in logic.js (QuizLogic); the question bank lives in questions.js.

(function () {
  "use strict";

  var SECONDS_PER_QUESTION = 20;
  var BEST_KEY_PREFIX = "quiz-app-best-";
  var app = document.getElementById("app");

  var session = null;
  var categoryKey = null;
  var timerId = null;
  var secondsLeft = SECONDS_PER_QUESTION;
  var locked = false; // true after answering, until "Next" is pressed

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function bestScore(key) {
    try {
      var raw = localStorage.getItem(BEST_KEY_PREFIX + key);
      var value = raw === null ? null : Number(raw);
      return Number.isFinite(value) ? value : null;
    } catch (e) {
      return null;
    }
  }

  function saveBest(key, percent) {
    var best = QuizLogic.updateBest(bestScore(key), percent);
    try {
      localStorage.setItem(BEST_KEY_PREFIX + key, String(best));
    } catch (e) {
      /* storage unavailable (private mode) — quiz still works */
    }
    return best;
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  // ---------- Category picker ----------
  function showCategories() {
    stopTimer();
    session = null;
    app.textContent = "";
    var grid = el("div", "categories");

    Object.keys(QuizQuestions).forEach(function (key) {
      var category = QuizQuestions[key];
      var card = el("button", "category-card");
      card.type = "button";
      card.appendChild(el("h2", "", category.label));
      card.appendChild(el("p", "", category.blurb));
      var best = bestScore(key);
      var meta = category.questions.length + " questions · " + SECONDS_PER_QUESTION + "s each";
      if (best !== null) meta += " · Best: " + best + "%";
      card.appendChild(el("span", "category-meta", meta));
      card.addEventListener("click", function () { startQuiz(key); });
      grid.appendChild(card);
    });

    app.appendChild(grid);
  }

  // ---------- Quiz screen ----------
  function startQuiz(key) {
    categoryKey = key;
    session = QuizLogic.createSession(QuizQuestions[key].questions);
    showQuestion();
  }

  function showQuestion() {
    stopTimer();
    locked = false;
    secondsLeft = SECONDS_PER_QUESTION;

    var question = QuizLogic.currentQuestion(session);
    var total = session.questions.length;
    var number = session.index + 1;

    app.textContent = "";
    var panel = el("section", "panel");

    var top = el("div", "quiz-top");
    top.appendChild(el("span", "", QuizQuestions[categoryKey].label + " · Question " + number + " of " + total));
    var timer = el("span", "timer", secondsLeft + "s");
    timer.id = "timer";
    top.appendChild(timer);
    panel.appendChild(top);

    var progress = el("div", "progress");
    var bar = el("div", "progress-bar");
    bar.style.width = ((number - 1) / total) * 100 + "%";
    progress.appendChild(bar);
    panel.appendChild(progress);

    panel.appendChild(el("h2", "question", question.question));

    var options = el("div", "options");
    question.options.forEach(function (option, i) {
      var btn = el("button", "option");
      btn.type = "button";
      btn.dataset.value = option;
      btn.appendChild(el("span", "key", String(i + 1)));
      btn.appendChild(el("span", "", option));
      btn.addEventListener("click", function () { choose(option, btn); });
      options.appendChild(btn);
    });
    panel.appendChild(options);

    var feedback = el("p", "feedback");
    feedback.id = "feedback";
    panel.appendChild(feedback);

    var actions = el("div", "actions");
    var nextBtn = el("button", "btn", number === total ? "See results" : "Next question");
    nextBtn.type = "button";
    nextBtn.id = "next-btn";
    nextBtn.hidden = true;
    nextBtn.addEventListener("click", function () {
      if (session.finished) showResults();
      else showQuestion();
    });
    actions.appendChild(nextBtn);

    var quitBtn = el("button", "btn secondary", "Quit to categories");
    quitBtn.type = "button";
    quitBtn.addEventListener("click", showCategories);
    actions.appendChild(quitBtn);
    panel.appendChild(actions);

    app.appendChild(panel);
    startTimer(timer);
  }

  function startTimer(timerNode) {
    timerId = setInterval(function () {
      secondsLeft -= 1;
      timerNode.textContent = Math.max(secondsLeft, 0) + "s";
      if (secondsLeft <= 5) timerNode.classList.add("low");
      if (secondsLeft <= 0) {
        stopTimer();
        choose(null, null); // timeout counts as unanswered
      }
    }, 1000);
  }

  function choose(selected, clickedBtn) {
    if (locked || !session || session.finished) return;
    locked = true;
    stopTimer();

    var result = QuizLogic.answerCurrent(session, selected);

    var buttons = app.querySelectorAll(".option");
    buttons.forEach(function (btn) {
      btn.disabled = true;
      if (btn.dataset.value === result.correctAnswer) btn.classList.add("correct");
      else if (btn === clickedBtn) btn.classList.add("wrong");
    });

    var feedback = document.getElementById("feedback");
    if (result.timedOut) {
      feedback.textContent = "Time up. Correct answer: " + result.correctAnswer;
      feedback.className = "feedback bad";
    } else if (result.correct) {
      feedback.textContent = "Correct.";
      feedback.className = "feedback good";
    } else {
      feedback.textContent = "Not quite. Correct answer: " + result.correctAnswer;
      feedback.className = "feedback bad";
    }

    var nextBtn = document.getElementById("next-btn");
    nextBtn.hidden = false;
    nextBtn.focus();
  }

  // ---------- Results ----------
  function showResults() {
    stopTimer();
    var percent = QuizLogic.percentage(session);
    var best = saveBest(categoryKey, percent);

    app.textContent = "";
    var panel = el("section", "panel");
    panel.appendChild(el("p", "eyebrow", QuizQuestions[categoryKey].label + " — result"));
    panel.appendChild(el("p", "score-line",
      QuizLogic.score(session) + " / " + session.questions.length + "  ·  " + percent + "%"));
    panel.appendChild(el("p", "grade-line",
      QuizLogic.grade(percent) + " · Best score in this category: " + best + "%"));

    var actions = el("div", "actions");
    var retryBtn = el("button", "btn", "Try again");
    retryBtn.type = "button";
    retryBtn.addEventListener("click", function () { startQuiz(categoryKey); });
    actions.appendChild(retryBtn);

    var homeBtn = el("button", "btn secondary", "Change category");
    homeBtn.type = "button";
    homeBtn.addEventListener("click", showCategories);
    actions.appendChild(homeBtn);
    panel.appendChild(actions);

    panel.appendChild(el("h2", "", "Review your answers"));
    var review = el("div", "review");
    QuizLogic.review(session).forEach(function (row, i) {
      var item = el("article", "review-item" + (row.correct ? " correct" : ""));
      item.appendChild(el("h3", "", (i + 1) + ". " + row.question));
      if (row.timedOut) {
        item.appendChild(el("p", "yours-bad", "Your answer: (timed out)"));
      } else if (!row.correct) {
        item.appendChild(el("p", "yours-bad", "Your answer: " + row.selected));
      }
      item.appendChild(el("p", "answer-good", "Correct answer: " + row.correctAnswer));
      if (row.explanation) item.appendChild(el("p", "", row.explanation));
      review.appendChild(item);
    });
    panel.appendChild(review);
    app.appendChild(panel);
  }

  // Number keys 1-4 answer the current question.
  document.addEventListener("keydown", function (event) {
    if (!session || locked) return;
    var n = Number(event.key);
    if (n >= 1 && n <= 4) {
      var buttons = app.querySelectorAll(".option");
      if (buttons[n - 1]) buttons[n - 1].click();
    }
  });

  showCategories();
})();
