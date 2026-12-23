// Question bank. Each question: question, options (4), answer (exact option
// text), explanation shown on the review screen.

(function (global) {
  "use strict";

  var CATEGORIES = {
    javascript: {
      label: "JavaScript",
      blurb: "Core language, DOM and browser storage.",
      questions: [
        {
          question: "Which keyword declares a constant that cannot be reassigned?",
          options: ["var", "let", "const", "static"],
          answer: "const",
          explanation: "const creates a binding that cannot be reassigned after declaration.",
        },
        {
          question: "What does DOM stand for?",
          options: ["Document Object Model", "Data Object Mode", "Digital Order Model", "Document Oriented Machine"],
          answer: "Document Object Model",
          explanation: "The DOM is the browser's object representation of the page structure.",
        },
        {
          question: "Which method adds an item to the end of an array?",
          options: ["push()", "pop()", "shift()", "slice()"],
          answer: "push()",
          explanation: "push() appends; pop() removes from the end, shift() from the start.",
        },
        {
          question: "The === operator checks value and what else?",
          options: ["type", "length", "name", "scope"],
          answer: "type",
          explanation: "=== is strict equality: no type conversion, so 1 === '1' is false.",
        },
        {
          question: "Data saved in localStorage survives what?",
          options: ["page reload", "nothing", "only the session", "a server restart"],
          answer: "page reload",
          explanation: "localStorage persists across reloads and browser restarts until cleared.",
        },
        {
          question: "Which of these is NOT a JavaScript data type?",
          options: ["string", "boolean", "float", "undefined"],
          answer: "float",
          explanation: "JavaScript has one number type; there is no separate float type.",
        },
        {
          question: "What does JSON.parse() do?",
          options: ["Converts a JSON string to an object", "Converts an object to a string", "Validates HTML", "Sends a network request"],
          answer: "Converts a JSON string to an object",
          explanation: "JSON.stringify() does the reverse: object to JSON string.",
        },
        {
          question: "Which event fires when a button is clicked?",
          options: ["onclick", "onhover", "onpress", "ontap"],
          answer: "onclick",
          explanation: "addEventListener('click', ...) is the modern way to handle it.",
        },
      ],
    },
    htmlcss: {
      label: "HTML & CSS",
      blurb: "Semantic markup, layout and responsive design.",
      questions: [
        {
          question: "Which tag is used for the largest heading?",
          options: ["<h1>", "<h6>", "<head>", "<heading>"],
          answer: "<h1>",
          explanation: "Headings run h1 (largest) to h6 (smallest).",
        },
        {
          question: "Which attribute gives an image alternative text?",
          options: ["alt", "title", "src", "caption"],
          answer: "alt",
          explanation: "alt text is read by screen readers and shown if the image fails to load.",
        },
        {
          question: "Which CSS property makes a flex container?",
          options: ["display: flex", "position: flex", "float: flex", "align: flex"],
          answer: "display: flex",
          explanation: "Flexbox lays children out along a row or column with gap and alignment.",
        },
        {
          question: "What does the 'viewport' meta tag control?",
          options: ["How the page scales on mobile", "The page title", "Search ranking", "Font loading"],
          answer: "How the page scales on mobile",
          explanation: "width=device-width, initial-scale=1 makes layouts responsive on phones.",
        },
        {
          question: "Which selector targets an element by its id?",
          options: ["#header", ".header", "header", "*header"],
          answer: "#header",
          explanation: "A dot (.header) targets a class; a hash targets an id.",
        },
        {
          question: "Which HTML element is semantic for navigation links?",
          options: ["<nav>", "<div>", "<span>", "<link>"],
          answer: "<nav>",
          explanation: "Semantic tags like nav, main and footer describe meaning, not just layout.",
        },
        {
          question: "In CSS, 'margin' is space where?",
          options: ["Outside the border", "Inside the border", "Between text lines", "Around the text only"],
          answer: "Outside the border",
          explanation: "Padding is inside the border; margin is outside it.",
        },
        {
          question: "Which unit is relative to the root font size?",
          options: ["rem", "px", "cm", "vh"],
          answer: "rem",
          explanation: "rem scales with the html font size; vh is relative to viewport height.",
        },
      ],
    },
    sqa: {
      label: "SQA Basics",
      blurb: "Manual testing fundamentals and bug reporting.",
      questions: [
        {
          question: "What is the main purpose of regression testing?",
          options: ["Check old features still work after a change", "Test only new features", "Measure page speed", "Review code style"],
          answer: "Check old features still work after a change",
          explanation: "Regression testing confirms a fix or feature did not break existing behaviour.",
        },
        {
          question: "A bug report should always include what?",
          options: ["Steps to reproduce", "The developer's name", "A screenshot of the logo", "The project budget"],
          answer: "Steps to reproduce",
          explanation: "Steps, expected result and actual result let a developer recreate the bug.",
        },
        {
          question: "Severity describes what about a defect?",
          options: ["Its impact on the application", "How fast it must be fixed", "Who found it", "When it was found"],
          answer: "Its impact on the application",
          explanation: "Priority is fix urgency; severity is impact. They are not the same.",
        },
        {
          question: "Boundary value analysis tests values where?",
          options: ["At the edges of allowed ranges", "Only in the middle", "Random values", "Only invalid values"],
          answer: "At the edges of allowed ranges",
          explanation: "Defects cluster at boundaries, e.g. testing 17, 18 and 19 for an 18+ rule.",
        },
        {
          question: "Smoke testing is done to verify what?",
          options: ["The build is stable enough for further testing", "Every edge case", "Performance under load", "Security vulnerabilities"],
          answer: "The build is stable enough for further testing",
          explanation: "A quick smoke pass checks critical paths before detailed testing starts.",
        },
        {
          question: "Which is an example of a functional test?",
          options: ["Login with valid credentials succeeds", "Page loads in 2 seconds", "Button colour matches design", "Server handles 1000 users"],
          answer: "Login with valid credentials succeeds",
          explanation: "Functional tests verify behaviour; speed and load are non-functional.",
        },
        {
          question: "A test case must have an expected result so that what is possible?",
          options: ["A clear pass/fail decision", "Faster execution", "Shorter reports", "Automatic fixing"],
          answer: "A clear pass/fail decision",
          explanation: "Without an expected result, the tester cannot judge the actual outcome.",
        },
        {
          question: "Retesting is performed when?",
          options: ["After a defect fix, to confirm it works", "Before development starts", "Only at project end", "Instead of regression testing"],
          answer: "After a defect fix, to confirm it works",
          explanation: "Retest the fixed defect first, then regression-test around it.",
        },
      ],
    },
  };

  if (typeof module !== "undefined" && module.exports) module.exports = CATEGORIES;
  global.QuizQuestions = CATEGORIES;
})(typeof window !== "undefined" ? window : globalThis);
