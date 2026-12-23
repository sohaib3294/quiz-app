// Run with: node --test logic.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const Logic = require("./logic.js");
const CATEGORIES = require("./questions.js");

// Deterministic random source so shuffles are stable in tests.
function seeded(seed) {
  let s = seed;
  return function () {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

const sample = [
  { question: "Q1", options: ["a", "b", "c", "d"], answer: "b", explanation: "because b" },
  { question: "Q2", options: ["w", "x", "y", "z"], answer: "z", explanation: "because z" },
  { question: "Q3", options: ["1", "2", "3", "4"], answer: "3", explanation: "because 3" },
];

test("shuffle keeps every item exactly once and does not mutate input", () => {
  const input = [1, 2, 3, 4, 5];
  const out = Logic.shuffle(input, seeded(42));
  assert.deepEqual([...out].sort(), [1, 2, 3, 4, 5]);
  assert.deepEqual(input, [1, 2, 3, 4, 5]);
});

test("createSession rejects an empty question list", () => {
  assert.throws(() => Logic.createSession([]), /at least one question/);
});

test("correct answer stays correct after options are shuffled", () => {
  const session = Logic.createSession(sample, seeded(7));
  while (!session.finished) {
    const q = Logic.currentQuestion(session);
    assert.ok(q.options.includes(q.answer));
    const result = Logic.answerCurrent(session, q.answer);
    assert.equal(result.correct, true);
  }
  assert.equal(Logic.score(session), 3);
  assert.equal(Logic.percentage(session), 100);
});

test("wrong answer and timeout both score zero for that question", () => {
  const session = Logic.createSession(sample, seeded(7));
  const q = Logic.currentQuestion(session);
  const wrong = q.options.find((o) => o !== q.answer);
  assert.equal(Logic.answerCurrent(session, wrong).correct, false);
  const timeout = Logic.answerCurrent(session, null);
  assert.equal(timeout.timedOut, true);
  assert.equal(timeout.correct, false);
  assert.equal(Logic.score(session), 0);
});

test("answering after the quiz finished throws", () => {
  const session = Logic.createSession(sample, seeded(1));
  while (!session.finished) Logic.answerCurrent(session, Logic.currentQuestion(session).answer);
  assert.throws(() => Logic.answerCurrent(session, "a"), /already finished/);
  assert.equal(Logic.currentQuestion(session), null);
});

test("percentage and grade bands", () => {
  assert.equal(Logic.grade(95), "Excellent");
  assert.equal(Logic.grade(75), "Good");
  assert.equal(Logic.grade(60), "Pass");
  assert.equal(Logic.grade(40), "Needs practice");
  assert.equal(Logic.grade(10), "Keep learning");
});

test("review reports selected, correct answer and timeout flag", () => {
  const session = Logic.createSession(sample, seeded(3));
  Logic.answerCurrent(session, Logic.currentQuestion(session).answer);
  Logic.answerCurrent(session, null);
  Logic.answerCurrent(session, "definitely-wrong");
  const rows = Logic.review(session);
  assert.equal(rows.length, 3);
  assert.equal(rows[0].correct, true);
  assert.equal(rows[1].timedOut, true);
  assert.equal(rows[1].selected, null);
  assert.equal(rows[2].correct, false);
  assert.ok(rows.every((r) => r.correctAnswer && r.explanation));
});

test("updateBest only improves, never lowers", () => {
  assert.equal(Logic.updateBest(null, 60), 60);
  assert.equal(Logic.updateBest(80, 60), 80);
  assert.equal(Logic.updateBest(80, 90), 90);
});

test("question bank: every answer is one of its options, 4 options each", () => {
  for (const [key, category] of Object.entries(CATEGORIES)) {
    assert.ok(category.questions.length >= 5, key + " needs enough questions");
    for (const q of category.questions) {
      assert.equal(q.options.length, 4, q.question);
      assert.ok(q.options.includes(q.answer), q.question);
      assert.equal(new Set(q.options).size, 4, "duplicate options: " + q.question);
      assert.ok(q.explanation.length > 0, q.question);
    }
  }
});
