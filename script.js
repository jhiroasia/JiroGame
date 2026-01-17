// List of code-related words
const level2CodeLines = [
  "<h1>Hello World</h1>"
];

const words = [
  "<p>",
  "<div>",
  "<span>",
  "<input>",
  "display: flex;",
  "margin",
  "padding",
  "const",
  "let",
  "addEventListener",
  "function",
  "return",
  "if",
  "else",
  "for"
];

// Grab elements from the HTML
//================ LEVEL 1 =========================================
const wordDisplay = document.getElementById("word");
const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
const game = document.getElementById("game");
const level1Btn = document.getElementById("level1-btn");
const level2Btn = document.getElementById("level2-btn");

let time = 5;
let score = 0;
let timerInterval;
let currentLevel = null;

// ================ LEVEL 2 STUFF=====================================
const level2 = document.getElementById("level2");
const level2Input = document.getElementById("level2-input");
const level2BackBtn = document.getElementById("level2-back-btn");
const level2CodeDisplay = document.getElementById("level2-code");
const level2CheckpointBtn = document.getElementById("level2-checkpoint-btn");
const level2Output = document.getElementById("level2-output");
const level2Preview = document.getElementById("level2-preview");


let level2Index = 0;
//The code the player has successfully written so far
let builtCode = [];

//========================= GENERAL STUFF ==============================
// Pick a random word from the array
function getRandomWord() {
  const index = Math.floor(Math.random() * words.length);
  return words[index];
}

// Show a new word on screen
function showNewWord() {
  const randomWord = getRandomWord();
  wordDisplay.textContent = randomWord;
  input.value = "";

  time = 5;
  timeDisplay.textContent = time;
}


function startTimer() {
  clearInterval(timerInterval); // safety reset

  timerInterval = setInterval(() => {
    time--;
    timeDisplay.textContent = time;

    if (time === 0) {
      clearInterval(timerInterval);
      gameOver();
    }
  }, 1000);
}


function gameOver() {
  clearInterval(timerInterval);
  input.disabled = true;

  restartBtn.style.display = "block";
  menuBtn.style.display = "block";
}
//====================================================================
//============================LEVEL 1 ================================
function startLevel1() {
  menu.style.display = "none";
  game.style.display = "block";

  // Reset state
  score = 0;
  time = 5;
  input.disabled = false;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = time;

  showNewWord();
  startTimer();
}

level1Btn.addEventListener("click", () => {
  currentLevel = 1;
  startLevel1();
});

//===============================LEVEL 2==============================
function startLevel2() {
  currentLevel = 2;

  menu.style.display = "none";
  game.style.display = "none";
  level2.style.display = "block";

  level2Index = 0;
  builtCode = [];
  level2Output.textContent = "";

  level2Input.value = "";
  level2Input.disabled = false;
  level2Preview.srcdoc = "";


  showLevel2Code();
  level2Input.focus();
}

function renderPreview() {
  const iframeDoc =
    level2Preview.contentDocument ||
    level2Preview.contentWindow.document;

  iframeDoc.open();
  iframeDoc.write(builtCode.join("\n"));
  iframeDoc.close();
}


function showLevel2Code() {
  level2CodeDisplay.textContent = level2CodeLines[level2Index];
}

function level2Complete() {
  level2CodeDisplay.textContent = "✅ Level Complete!";
  level2Input.disabled = true;
  console.log(builtCode);
}

level2Btn.addEventListener("click", () => {
  startLevel2();
});

level2BackBtn.addEventListener("click", () => {
  level2.style.display = "none";
  menu.style.display = "block";
});

level2Input.addEventListener("input", () => {
  const typed = level2Input.value;
  const currentLine = level2CodeLines[level2Index];

  if (typed === currentLine) {
    builtCode.push(currentLine);
    level2Index++;
    level2Input.value = "";


    if (level2Index < level2CodeLines.length) {
      showLevel2Code();
    } else {
      level2Complete();
    }
  }
});

level2CheckpointBtn.addEventListener("click", () => {
  level2Output.textContent = builtCode.join("\n");
  renderPreview();
});



//=====================================================================
//=============================== RESTART BTN =========================
restartBtn.addEventListener("click", () => {
  score = 0;
  time = 5;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = time;

  input.disabled = false;
  input.value = "";

  restartBtn.style.display = "none";
  menuBtn.style.display = "none";

  showNewWord();
  startTimer();
});
//=====================================================================
//=========================MENU BTN====================================
menuBtn.addEventListener("click", () => {
  // Stop game
  clearInterval(timerInterval);

  // Reset state
  score = 0;
  time = 5;
  input.value = "";
  input.disabled = true;

  restartBtn.style.display = "none";
  menuBtn.style.display = "none";

  // Switch views
  game.style.display = "none";
  menu.style.display = "block";
});

//======================TYPING TRACK =============================
// Check user input as they type
input.addEventListener("input", () => {
  const typedText = input.value;
  const currentWord = wordDisplay.textContent;

  if (typedText === currentWord) {
    score++;
    scoreDisplay.textContent = score;
    showNewWord();
  }
});
//=================================================================

