require("dotenv").config();
const mongoose = require("mongoose");
const Task = require("../models/Task");
const Assignment = require("../models/Assignment");

const L = {
  1: "Programming and Web Basics",
  2: "Backend and Databases",
  3: "Frontend Development",
  4: "Machine Learning Basics",
  5: "LLMs and AI Applications",
  6: "Deployment and Capstone",
};

const t = (order, level, title, description, skills, estimatedHours, resources) => ({
  roadmap: "full-stack-ai",
  order,
  level,
  levelTitle: L[level],
  title,
  description,
  skills: skills.map((name) => ({ name, weight: 1 })),
  estimatedHours,
  resources,
});

const tasks = [
  t(1, 1, "Build a personal portfolio page",
    "Create a responsive portfolio page with HTML and CSS and publish it in a Git repository.",
    ["Semantic HTML", "Responsive CSS", "Git basics"], 6,
    [{ title: "MDN Learn Web Development", url: "https://developer.mozilla.org/en-US/docs/Learn" },
     { title: "Pro Git book", url: "https://git-scm.com/book/en/v2" }]),
  t(2, 1, "Build a JavaScript to-do app",
    "Build a to-do app where users can add, complete and delete items using plain JavaScript.",
    ["JavaScript logic", "DOM events", "Git commits"], 8,
    [{ title: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide" }]),
  t(3, 2, "Build a REST API",
    "Create a REST API with Node and Express that stores data in MongoDB and supports create, read, update and delete.",
    ["HTTP methods and routing", "Status codes", "CRUD with a database", "Input validation"], 10,
    [{ title: "Express documentation", url: "https://expressjs.com/" },
     { title: "HTTP response status codes", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status" }]),
  t(4, 2, "Add authentication to your API",
    "Add sign-up, login and protected routes to your API using hashed passwords and JWT tokens.",
    ["Password hashing", "JWT tokens", "Protected routes", "Environment variables"], 8,
    [{ title: "The Twelve-Factor App: Config", url: "https://12factor.net/config" }]),
  t(5, 3, "Build a React app that uses your API",
    "Build a React app that shows data from your API with multiple pages.",
    ["Components and props", "State and hooks", "API calls", "Routing"], 12,
    [{ title: "React documentation", url: "https://react.dev/learn" }]),
  t(6, 3, "Build forms with validation",
    "Add forms to your React app with validation, loading states and clear error messages.",
    ["Form handling", "Validation", "Loading and error states"], 8,
    [{ title: "React: Reacting to Input with State", url: "https://react.dev/learn/reacting-to-input-with-state" }]),
  t(7, 4, "Train a simple classifier",
    "Train a classification model on a small dataset and report its accuracy, precision and recall.",
    ["Train/test split", "Model choice", "Accuracy, precision and recall", "Overfitting"], 10,
    [{ title: "scikit-learn user guide", url: "https://scikit-learn.org/stable/user_guide.html" }]),
  t(8, 4, "Improve your model",
    "Improve your classifier using better features, cross-validation and tuning, then compare results.",
    ["Feature engineering", "Cross-validation", "Hyperparameter tuning", "Comparing models"], 10,
    [{ title: "scikit-learn: Model selection", url: "https://scikit-learn.org/stable/model_selection.html" }]),
  t(9, 5, "Build a chatbot with an LLM API",
    "Build a chatbot that calls an LLM API, remembers the conversation and handles errors safely.",
    ["Prompt writing", "API calls and key safety", "Passing context", "Error and rate-limit handling"], 12,
    [{ title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/" }]),
  t(10, 5, "Add document question answering",
    "Let the chatbot answer questions from your own documents using chunking and similarity search.",
    ["Text chunking", "Embeddings and similarity search", "Grounding answers in documents"], 14,
    [{ title: "Prompt Engineering Guide: RAG", url: "https://www.promptingguide.ai/techniques/rag" }]),
  t(11, 6, "Deploy your full-stack app",
    "Deploy your frontend and backend online and connect them to a cloud database.",
    ["Environment variables", "Hosting frontend and backend", "CORS and HTTPS", "Basic monitoring"], 8,
    [{ title: "Vercel documentation", url: "https://vercel.com/docs" }]),
  t(12, 6, "Capstone: full-stack AI app",
    "Plan, build, test and present a complete full-stack application that uses AI.",
    ["Project planning", "Integration", "Testing", "Presenting your work"], 30,
    [{ title: "MDN: Software testing", url: "https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing" }]),
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Assignment.deleteMany({});   // development only
  await Task.deleteMany({});
  await Task.insertMany(tasks);
  console.log(`Seeded ${tasks.length} tasks`);
  await mongoose.disconnect();
})();