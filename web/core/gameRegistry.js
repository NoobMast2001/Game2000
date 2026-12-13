
export const games = [
    {
        id: "clicker",
        name: "Clicker Challenge",
        category: "arcade",
        description: "امتیاز بگیر و سرعت عملت رو بسنج!",
        module: "../categories/arcade/clicker.js"
    },
    {
        id: "reaction-test",
        name: "Reaction Test",
        category: "arcade",
        description: "سرعت واکنش خودت رو امتحان کن!",
        module: "../categories/arcade/reaction-test.js"
    },
    {
        id: "catch-object",
        name: "Catch Object",
        category: "arcade",
        description: "اشیای در حال سقوط رو بگیر!",
        module: "../categories/arcade/catch-object.js"
    },
    {
        id: "number-memory",
        name: "Number Memory",
        category: "memory",
        description: "اعداد را به خاطر بسپار و حافظه‌ات را تقویت کن!",
        module: "../categories/memory/number-memory.js"
    },

    {
        id: "memory-cards",
        name: "Memory Cards",
        category: "memory",
        description: "کارت‌های مشابه را پیدا کن!",
        module: "../categories/memory/memory-cards.js"
    },

    {
        id: "sequence-memory",
        name: "Sequence Memory",
        category: "memory",
        description: "ترتیب رنگ‌ها را به خاطر بسپار و تکرار کن!",
        module: "../categories/memory/sequence-memory.js"
    }

];

export function getAllGames() {
    return games;
}

export function getGamesByCategory(category) {
    return games.filter(game => game.category === category);
}

export function getGameById(id) {
    return games.find(game => game.id === id);
}
