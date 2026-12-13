
let timer = null;
let currentNumber = "";
let level = 1;
let bestScore = Number(localStorage.getItem("numberMemoryBest")) || 0;
let showingNumber = false;

export function init() {
    const app = document.querySelector(".app");

    if (!app) return;

    // ساخت محیط بازی
    app.innerHTML = `
        <section class="number-memory">
            <a href="memory.html" class="back-button">بازگشت به Memory ←</a>

            <h1>🔢 Number Memory</h1>
            <p>عدد نمایش داده‌شده را به خاطر بسپار!</p>

            <div class="memory-stats">
                <div>مرحله: <strong id="level">1</strong></div>
                <div>رکورد: <strong id="best">${bestScore}</strong></div>
            </div>

            <div class="number-display" id="numberDisplay">
                آماده‌ای؟
            </div>

            <p id="message">برای شروع بازی دکمه را بزن.</p>

            <input
                type="number"
                id="numberInput"
                placeholder="عدد را وارد کن"
                disabled
            >

            <button id="submitBtn" disabled>بررسی پاسخ</button>
            <button id="startBtn">شروع بازی</button>
        </section>
    `;

    const levelElement = app.querySelector("#level");
    const bestElement = app.querySelector("#best");
    const display = app.querySelector("#numberDisplay");
    const message = app.querySelector("#message");
    const input = app.querySelector("#numberInput");
    const submitBtn = app.querySelector("#submitBtn");
    const startBtn = app.querySelector("#startBtn");

    // پاک‌سازی وضعیت قبلی
    function clearTimer() {
        if (timer) {
            clearTimeout(timer);
            timer = null;
        }
    }

    // نمایش عدد مرحله
    function showNumber() {
        showingNumber = true;
        currentNumber = "";

        for (let i = 0; i < level; i++) {
            currentNumber += Math.floor(Math.random() * 10);
        }

        display.textContent = currentNumber;
        message.textContent = "عدد را به خاطر بسپار...";
        input.disabled = true;
        submitBtn.disabled = true;
        input.value = "";

        timer = setTimeout(() => {
            display.textContent = "؟";
            message.textContent = "حالا عدد را وارد کن!";
            input.disabled = false;
            submitBtn.disabled = false;
            input.focus();
            showingNumber = false;
            timer = null;
        }, Math.max(1200, 3500 - level * 180));
    }

    // شروع یک دور
    function startGame() {
        clearTimer();
        level = 1;
        levelElement.textContent = level;
        message.textContent = "با دقت نگاه کن!";
        startBtn.textContent = "شروع دوباره";
        showNumber();
    }

    // بررسی پاسخ
    function checkAnswer() {
        if (showingNumber || input.disabled) return;

        if (input.value === currentNumber) {
            level++;

            if (level - 1 > bestScore) {
                bestScore = level - 1;
                localStorage.setItem("numberMemoryBest", bestScore);
                bestElement.textContent = bestScore;
            }

            levelElement.textContent = level;
            message.textContent = "آفرین! درست بود 🎉";
            display.textContent = "✓";
            input.disabled = true;
            submitBtn.disabled = true;

            timer = setTimeout(() => {
                timer = null;
                showNumber();
            }, 1000);

        } else {
            message.textContent = `پاسخ درست: ${currentNumber}`;
            display.textContent = "پایان بازی!";
            input.disabled = true;
            submitBtn.disabled = true;
            startBtn.textContent = "تلاش دوباره";
        }
    }

    startBtn.addEventListener("click", startGame);
    submitBtn.addEventListener("click", checkAnswer);

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            checkAnswer();
        }
    });

    // پاک‌سازی تایمر هنگام خروج از بازی
    return () => {
        clearTimer();
    };
}

export function destroy() {
    if (timer) {
        clearTimeout(timer);
        timer = null;
    }

    currentNumber = "";
    showingNumber = false;
}
