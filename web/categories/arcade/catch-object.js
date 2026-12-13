
let gameInterval = null;
let spawnInterval = null;
let keyHandler = null;

export function init() {
    const app = document.querySelector(".app");

    // ساخت محیط بازی
    app.innerHTML = `
        <section class="catch-game">
            <h2>🧺 Catch Object</h2>
            <p>اشیای در حال سقوط رو بگیر و امتیاز جمع کن!</p>

            <div class="catch-stats">
                <span>امتیاز: <strong id="catchScore">0</strong></span>
                <span>زمان: <strong id="catchTime">30</strong></span>
                <span>جان: <strong id="catchLives">3</strong></span>
            </div>

            <div id="catchArea" style="
                position:relative;
                height:380px;
                overflow:hidden;
                background:#151d2b;
                border:1px solid #34445c;
                border-radius:16px;
                margin:18px 0;
            ">
                <div id="catchPlayer" style="
                    position:absolute;
                    bottom:12px;
                    left:50%;
                    transform:translateX(-50%);
                    font-size:38px;
                    transition:left .08s;
                ">🧺</div>
            </div>

            <div class="catch-controls">
                <button id="moveLeft">⬅️</button>
                <button id="moveRight">➡️</button>
            </div>

            <button id="catchStart">شروع بازی</button>
            <button id="catchBack">بازگشت</button>
        </section>
    `;

    const area = document.getElementById("catchArea");
    const player = document.getElementById("catchPlayer");
    const scoreDisplay = document.getElementById("catchScore");
    const timeDisplay = document.getElementById("catchTime");
    const livesDisplay = document.getElementById("catchLives");
    const startBtn = document.getElementById("catchStart");

    let score = 0;
    let timeLeft = 30;
    let lives = 3;
    let playerX = 50;
    let objects = [];
    let active = false;
    let lastSpawn = 0;

    // جابه‌جایی سبد
    function movePlayer(direction) {
        if (!active) return;

        playerX = Math.max(7, Math.min(93, playerX + direction * 7));
        player.style.left = playerX + "%";
    }

    // ساخت شیء جدید
    function spawnObject() {
        const item = document.createElement("div");

        item.textContent = ["⭐", "💎", "🟡"][Math.floor(Math.random() * 3)];
        item.style.cssText = `
            position:absolute;
            top:-35px;
            left:${Math.random() * 90 + 5}%;
            font-size:27px;
        `;

        area.appendChild(item);

        objects.push({
            element: item,
            x: parseFloat(item.style.left),
            y: -35
        });
    }

    // پایان بازی
    function endGame() {
        active = false;
        clearInterval(gameInterval);
        clearInterval(spawnInterval);

        startBtn.disabled = false;
        startBtn.textContent = "دوباره بازی کن";

        area.insertAdjacentHTML("beforeend", `
            <div style="
                position:absolute;
                inset:0;
                display:grid;
                place-items:center;
                background:#000a;
                color:white;
                text-align:center;
                font-size:22px;
                font-weight:bold;
            ">
                بازی تمام شد!<br>
                امتیاز نهایی: ${score}
            </div>
        `);
    }

    // حرکت اشیا و بررسی برخورد
    function updateGame() {
        const areaHeight = area.clientHeight;

        objects.forEach((obj, index) => {
            obj.y += 4;
            obj.element.style.top = obj.y + "px";

            const caught =
                obj.y >= areaHeight - 65 &&
                obj.y <= areaHeight - 25 &&
                Math.abs(obj.x - playerX) < 12;

            if (caught) {
                score++;
                scoreDisplay.textContent = score;
                obj.element.remove();
                objects.splice(index, 1);
                return;
            }

            if (obj.y > areaHeight) {
                lives--;
                livesDisplay.textContent = lives;
                obj.element.remove();
                objects.splice(index, 1);

                if (lives <= 0) endGame();
            }
        });
    }

    // شروع بازی
    function startGame() {
        if (active) return;

        objects.forEach(obj => obj.element.remove());
        objects = [];

        area.querySelectorAll(".game-result").forEach(el => el.remove());

        score = 0;
        timeLeft = 30;
        lives = 3;
        playerX = 50;
        active = true;

        scoreDisplay.textContent = score;
        timeDisplay.textContent = timeLeft;
        livesDisplay.textContent = lives;
        player.style.left = "50%";

        startBtn.disabled = true;

        gameInterval = setInterval(() => {
            updateGame();
        }, 30);

        spawnInterval = setInterval(spawnObject, 750);

        const timer = setInterval(() => {
            if (!active) {
                clearInterval(timer);
                return;
            }

            timeLeft--;
            timeDisplay.textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(timer);
                endGame();
            }
        }, 1000);
    }

    // کنترل با صفحه‌کلید
    keyHandler = event => {
        if (event.key === "ArrowLeft") movePlayer(-1);
        if (event.key === "ArrowRight") movePlayer(1);
    };

    document.addEventListener("keydown", keyHandler);

    document.getElementById("moveLeft").addEventListener("click", () => movePlayer(-1));
    document.getElementById("moveRight").addEventListener("click", () => movePlayer(1));
    startBtn.addEventListener("click", startGame);

    document.getElementById("catchBack").addEventListener("click", () => {
        window.location.href = "arcade.html";
    });
}

// پاک‌سازی بازی هنگام خروج
export function destroy() {
    clearInterval(gameInterval);
    clearInterval(spawnInterval);

    if (keyHandler) {
        document.removeEventListener("keydown", keyHandler);
    }
}
