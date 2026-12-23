// Pure quiz logic — no DOM access, so it can be unit-tested with Node.
// In the browser it is loaded as a classic script and exposed as window.QuizLogic.

(function (global) {
  "use strict";

  // Fisher-Yates shuffle. `random` is injectable so tests are deterministic.
  function shuffle(items, random) {
    var rand = typeof random === "function" ? random : Math.random;
    var copy = items.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  // Build a session: shuffled questions, each with shuffled options.
  // The correct answer is tracked by value, so shuffling options is safe.
  function createSession(questions, random) {
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("A quiz needs at least one question.");
    }
    var prepared = shuffle(questions, random).map(function (q) {
      return {
        question: q.question,
        options: shuffle(q.options, random),
        answer: q.answer,
        explanation: q.explanation || "",
      };
    });
    return {
      questions: prepared,
      index: 0,
      answers: [], // { selected: string|null, correct: boolean, timedOut: boolean }
      finished: false,
    };
  }

  function currentQuestion(session) {
    return session.finished ? null : session.questions[session.index];
  }

  // Record an answer for the current question. selected === null means timeout.
  function answerCurrent(session, selected) {
    if (session.finished) throw new Error("Quiz is already finished.");
    var q = session.questions[session.index];
    var timedOut = selected === null || selected === undefined;
    var correct = !timedOut && selected === q.answer;
    session.answers.push({ selected: timedOut ? null : selected, correct: correct, timedOut: timedOut });
    session.index += 1;
    if (session.index >= session.questions.length) session.finished = true;
    return { correct: correct, timedOut: timedOut, correctAnswer: q.answer };
  }

  function score(session) {
    return session.answers.filter(function (a) { return a.correct; }).length;
  }

  function percentage(session) {
    if (session.questions.length === 0) return 0;
    return Math.round((score(session) / session.questions.length) * 100);
  }

  function grade(percent) {
    if (percent >= 90) return "Excellent";
    if (percent >= 75) return "Good";
    if (percent >= 60) return "Pass";
    if (percent >= 40) return "Needs practice";
    return "Keep learning";
  }

  // Per-question review rows for the results screen.
  function review(session) {
    return session.questions.map(function (q, i) {
      var a = session.answers[i] || { selected: null, correct: false, timedOut: false };
      return {
        question: q.question,
        selected: a.selected,
        correctAnswer: q.answer,
        correct: a.correct,
        timedOut: a.timedOut,
        explanation: q.explanation,
      };
    });
  }

  // Best score is only replaced by a strictly better percentage.
  function updateBest(previousBest, percent) {
    if (typeof previousBest !== "number" || Number.isNaN(previousBest)) return percent;
    return Math.max(previousBest, percent);
  }

  var api = {
    shuffle: shuffle,
    createSession: createSession,
    currentQuestion: currentQuestion,
    answerCurrent: answerCurrent,
    score: score,
    percentage: percentage,
    grade: grade,
    review: review,
    updateBest: updateBest,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.QuizLogic = api;
})(typeof window !== "undefined" ? window : globalThis);
