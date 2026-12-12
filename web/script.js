// Telegram Mini App
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");

const clickBtn = document.getElementById("clickBtn");
const startBtn = document.getElementById("startBtn");

let score = 0;
let timeLeft = 10;
let gameActive = false;
let timerInterval = null;

// شروع بازی
startBtn.addEventListener("click", () => {

    if (gameActive) return;

    score = 0;
    timeLeft = 10;
    gameActive = true;

    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;

    startBtn.disabled = true;
    clickBtn.disabled = false;

    timerInterval = setInterval(() => {

        timeLeft--;
        timerDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }

    }, 1000);
});

// ثبت کلیک
clickBtn.addEventListener("click", () => {

    if (!gameActive) return;

    score++;

    scoreDisplay.textContent = score;
});

// پایان بازی
function endGame() {

    gameActive = false;

    clearInterval(timerInterval);

    clickBtn.disabled = true;
    startBtn.disabled = false;

    startBtn.textContent = "دوباره بازی کن";

    alert("بازی تمام شد! امتیاز شما: " + score);
}

// وضعیت اولیه
clickBtn.disabled = true;
