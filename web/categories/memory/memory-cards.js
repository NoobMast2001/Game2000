
let cards = [];
let selectedCards = [];
let matchedPairs = 0;
let moves = 0;
let locked = false;
let hideTimer = null;

const symbols = ["🍎", "🚀", "🎮", "⚽", "🌟", "🎧", "🍕", "🐱"];

export function init() {
    const app = document.querySelector(".app");
    if (!app) return;

    // ساخت صفحه بازی
    app.innerHTML = `
        <section class="memory-cards-game">
            <a href="memory.html" class="back-button">بازگشت به Memory ←</a>

            <h1>🃏 Memory Cards</h1>
            <p>کارت‌های مشابه را پیدا کن!</p>

            <div class="memory-stats">
                <div>حرکت‌ها: <strong id="moves">0</strong></div>
                <div>جفت‌های پیدا شده: <strong id="pairs">0</strong>/8</div>
            </div>

            <div class="cards-grid" id="cardsGrid"></div>

            <p id="gameMessage">برای شروع، کارت‌ها را انتخاب کن.</p>
            <button id="restartBtn">شروع دوباره</button>
        </section>
    `;

    const grid = app.querySelector("#cardsGrid");
    const movesElement = app.querySelector("#moves");
    const pairsElement = app.querySelector("#pairs");
    const message = app.querySelector("#gameMessage");
    const restartBtn = app.querySelector("#restartBtn");

    // مخلوط کردن کارت‌ها
    function shuffle(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    // شروع یا شروع دوباره بازی
    function startGame() {
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }

        cards = shuffle([...symbols, ...symbols]).map((symbol, index) => ({
            id: index,
            symbol,
            matched: false
        }));

        selectedCards = [];
        matchedPairs = 0;
        moves = 0;
        locked = false;

        movesElement.textContent = moves;
        pairsElement.textContent = matchedPairs;
        message.textContent = "دو کارت مشابه را پیدا کن!";

        renderCards();
    }

    // نمایش کارت‌ها
    function renderCards() {
        grid.innerHTML = "";

        cards.forEach(card => {
            const button = document.createElement("button");
            button.className = "memory-card";
            button.type = "button";
            button.textContent = card.matched || selectedCards.includes(card.id)
                ? card.symbol
                : "❔";

            if (card.matched) {
                button.classList.add("matched");
            }

            button.disabled = card.matched || locked;
            button.addEventListener("click", () => selectCard(card.id));

            grid.appendChild(button);
        });
    }

    // انتخاب کارت
    function selectCard(id) {
        if (locked || selectedCards.includes(id)) return;

        const card = cards.find(item => item.id === id);
        if (!card || card.matched) return;

        selectedCards.push(id);
        renderCards();

        if (selectedCards.length === 2) {
            moves++;
            movesElement.textContent = moves;

            const [first, second] = selectedCards.map(
                selectedId => cards.find(item => item.id === selectedId)
            );

            if (first.symbol === second.symbol) {
                first.matched = true;
                second.matched = true;
                matchedPairs++;
                pairsElement.textContent = matchedPairs;
                selectedCards = [];

                if (matchedPairs === symbols.length) {
                    message.textContent = `تبریک! همه جفت‌ها را در ${moves} حرکت پیدا کردی! 🎉`;
                } else {
                    message.textContent = "آفرین! یک جفت پیدا کردی.";
                }

                renderCards();
            } else {
                locked = true;
                message.textContent = "مشابه نیستند! دوباره تلاش کن.";

                hideTimer = setTimeout(() => {
                    hideTimer = null;
                    selectedCards = [];
                    locked = false;
                    renderCards();
                }, 850);
            }
        }
    }

    restartBtn.addEventListener("click", startGame);

    // آماده‌سازی بازی
    startGame();
}

export function destroy() {
    if (hideTimer) {
        clearTimeout(hideTimer);
        hideTimer = null;
    }

    cards = [];
    selectedCards = [];
    locked = false;
}
