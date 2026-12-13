
export function initClicker() {
    const app = document.querySelector(".app");

    // ساخت محیط بازی
    app.innerHTML = `
        <section class="clicker-game">
            <h2>🎮 Clicker Challenge</h2>
            <p>در ۱۰ ثانیه بیشترین تعداد کلیک رو ثبت کن!</p>

            <div class="game-stats">
                <p>امتیاز: <strong id="score">0</strong></p>
                <p>زمان: <strong id="timer">10</strong></p>
            </div>

            <button id="clickBtn" disabled>کلیک کن!</button>
            <button id="startBtn">شروع بازی</button>
            <button id="backBtn">بازگشت</button>
        </section>
    `;

    const scoreDisplay = document.getElementById("score");
    const timerDisplay = document.getElementById("timer");
    const clickBtn = document.getElementById("clickBtn");
    const startBtn = document.getElementById("startBtn");
    const backBtn = document.getElementById("backBtn");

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

    // ثبت کلیک‌ها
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

    // بازگشت به منوی آرکید
    backBtn.addEventListener("click", () => {
        window.location.href = "arcade.html";
    });
}
