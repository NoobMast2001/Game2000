
let sequence = [];
let userSequence = [];
let level = 1;
let bestScore = Number(localStorage.getItem("sequenceMemoryBest")) || 0;
let isPlaying = false;
let isShowing = false;
let sequenceTimer = null;

const colors = [
    { name: "قرمز", color: "#ef4444" },
    { name: "آبی", color: "#3b82f6" },
    { name: "سبز", color: "#22c55e" },
    { name: "زرد", color: "#eab308" }
];

export function init() {
    const app = document.querySelector(".app");
    if (!app) return;

    // ساخت محیط بازی
    app.innerHTML = `
        <section class="sequence-game">
            <a href="memory.html" class="back-button">بازگشت به Memory ←</a>

            <h1>🔠 Sequence Memory</h1>
            <p>ترتیب رنگ‌ها را به خاطر بسپار و تکرار کن!</p>

            <div class="memory-stats">
                <div>مرحله: <strong id="sequenceLevel">1</strong></div>
                <div>رکورد: <strong id="sequenceBest">${bestScore}</strong></div>
            </div>

            <div class="sequence-grid" id="sequenceGrid">
                ${colors.map((item, index) => `
                    <button
                        class="sequence-color"
                        data-index="${index}"
                        style="background:${item.color}"
                        aria-label="${item.name}">
                    </button>
                `).join("")}
            </div>

            <p id="sequenceMessage">برای شروع بازی دکمه را بزن.</p>
            <button id="sequenceStart">شروع بازی</button>
        </section>
    `;

    const grid = app.querySelector("#sequenceGrid");
    const levelElement = app.querySelector("#sequenceLevel");
    const bestElement = app.querySelector("#sequenceBest");
    const message = app.querySelector("#sequenceMessage");
    const startButton = app.querySelector("#sequenceStart");
    const colorButtons = [...grid.querySelectorAll(".sequence-color")];

    // پاک‌سازی تایمر
    function clearSequenceTimer() {
        if (sequenceTimer) {
            clearTimeout(sequenceTimer);
            sequenceTimer = null;
        }
    }

    // روشن کردن یک رنگ
    function flashColor(index) {
        const button = colorButtons[index];
        button.classList.add("active");

        sequenceTimer = setTimeout(() => {
            button.classList.remove("active");
            sequenceTimer = null;
        }, 450);
    }

    // نمایش ترتیب رنگ‌ها
    function showSequence() {
        isShowing = true;
        isPlaying = false;
        message.textContent = "به ترتیب رنگ‌ها دقت کن...";
        colorButtons.forEach(button => button.disabled = true);

        let index = 0;

        function showNext() {
            if (index >= sequence.length) {
                isShowing = false;
                isPlaying = true;
                userSequence = [];
                message.textContent = "حالا ترتیب را تکرار کن!";
                colorButtons.forEach(button => button.disabled = false);
                return;
            }

            flashColor(sequence[index]);
            index++;

            sequenceTimer = setTimeout(() => {
                sequenceTimer = null;
                showNext();
            }, 750);
        }

        showNext();
    }

    // رفتن به مرحله بعد
    function nextLevel() {
        level++;
        levelElement.textContent = level;

        sequence.push(Math.floor(Math.random() * colors.length));

        message.textContent = "مرحله بعدی آماده است...";
        sequenceTimer = setTimeout(() => {
            sequenceTimer = null;
            showSequence();
        }, 700);
    }

    // شروع بازی
    function startGame() {
        clearSequenceTimer();

        sequence = [Math.floor(Math.random() * colors.length)];
        userSequence = [];
        level = 1;
        isPlaying = false;
        isShowing = false;

        levelElement.textContent = level;
        message.textContent = "شروع شد! ترتیب رنگ‌ها را به خاطر بسپار.";
        startButton.textContent = "شروع دوباره";

        showSequence();
    }

    // بررسی انتخاب بازیکن
    function selectColor(index) {
        if (!isPlaying || isShowing) return;

        flashColor(index);
        userSequence.push(index);

        const currentIndex = userSequence.length - 1;

        if (userSequence[currentIndex] !== sequence[currentIndex]) {
            isPlaying = false;
            colorButtons.forEach(button => button.disabled = true);

            message.textContent = `اشتباه شد! تا مرحله ${level} پیش رفتی.`;

            if (level > bestScore) {
                bestScore = level;
                localStorage.setItem("sequenceMemoryBest", bestScore);
                bestElement.textContent = bestScore;
            }

            startButton.textContent = "تلاش دوباره";
            return;
        }

        if (userSequence.length === sequence.length) {
            isPlaying = false;
            message.textContent = "عالی بود! مرحله بعدی...";

            if (level > bestScore) {
                bestScore = level;
                localStorage.setItem("sequenceMemoryBest", bestScore);
                bestElement.textContent = bestScore;
            }

            nextLevel();
        }
    }

    // اتصال دکمه‌ها
    colorButtons.forEach((button, index) => {
        button.disabled = true;
        button.addEventListener("click", () => selectColor(index));
    });

    startButton.addEventListener("click", startGame);
}

export function destroy() {
    if (sequenceTimer) {
        clearTimeout(sequenceTimer);
        sequenceTimer = null;
    }

    sequence = [];
    userSequence = [];
    isPlaying = false;
    isShowing = false;
}
