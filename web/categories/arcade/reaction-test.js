
export function init() {
    const app = document.querySelector(".app");

    // ساخت محیط بازی
    app.innerHTML = `
        <section class="reaction-game">
            <h2>🎯 Reaction Test</h2>
            <p>سرعت واکنشت رو بسنج!</p>

            <div id="reactionArea" class="reaction-area">
                برای شروع کلیک کن
            </div>

            <p>زمان واکنش: <strong id="reactionTime">---</strong></p>
            <p>بهترین رکورد: <strong id="bestTime">---</strong></p>

            <button id="restartBtn">شروع بازی</button>
            <button id="backBtn">بازگشت</button>
        </section>
    `;

    const area = document.getElementById("reactionArea");
    const timeDisplay = document.getElementById("reactionTime");
    const bestDisplay = document.getElementById("bestTime");
    const restartBtn = document.getElementById("restartBtn");
    const backBtn = document.getElementById("backBtn");

    let state = "idle";
    let startTime = 0;
    let timeout = null;

    // خواندن بهترین رکورد ذخیره‌شده
    let bestTime = Number(localStorage.getItem("reactionBest")) || null;

    bestDisplay.textContent = bestTime ? `${bestTime} ms` : "---";

    // آماده‌سازی مرحله جدید
    function startGame() {
        clearTimeout(timeout);
        state = "waiting";

        area.style.background = "#b7791f";
        area.textContent = "صبر کن تا سبز بشه...";

        restartBtn.disabled = true;

        const delay = Math.floor(Math.random() * 3000) + 1500;

        timeout = setTimeout(() => {
            state = "ready";
            startTime = performance.now();

            area.style.background = "#00b894";
            area.textContent = "حالا کلیک کن!";
        }, delay);
    }

    // بررسی واکنش کاربر
    function handleClick() {
        if (state === "idle") {
            startGame();
            return;
        }

        if (state === "waiting") {
            clearTimeout(timeout);
            state = "idle";

            area.style.background = "#c0392b";
            area.textContent = "زود کلیک کردی! دوباره امتحان کن.";

            restartBtn.disabled = false;
            return;
        }

        if (state === "ready") {
            const reaction = Math.round(performance.now() - startTime);

            state = "idle";
            timeDisplay.textContent = `${reaction} ms`;

            area.style.background = "#263238";
            area.textContent = "آفرین! واکنشت ثبت شد.";

            // ذخیره رکورد بهتر
            if (!bestTime || reaction < bestTime) {
                bestTime = reaction;
                localStorage.setItem("reactionBest", bestTime);
                bestDisplay.textContent = `${bestTime} ms`;
            }

            restartBtn.disabled = false;
        }
    }

    // شروع دوباره بازی
    restartBtn.addEventListener("click", startGame);

    // ثبت واکنش با کلیک روی محدوده بازی
    area.addEventListener("click", handleClick);

    // بازگشت به منوی آرکید
    backBtn.addEventListener("click", () => {
        window.location.href = "arcade.html";
    });
}
