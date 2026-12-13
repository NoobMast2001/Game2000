
// اتصال به تلگرام
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

// دریافت دکمه دسته‌ها
const arcadeCategory = document.getElementById("arcadeCategory");
const memoryCategory = document.getElementById("memoryCategory");

// ورود به دسته Arcade
if (arcadeCategory) {
    arcadeCategory.addEventListener("click", () => {
        window.location.href = "arcade.html";
    });
}

// ورود به دسته Memory
if (memoryCategory) {
    memoryCategory.addEventListener("click", () => {
        window.location.href = "memory.html";
    });
}
