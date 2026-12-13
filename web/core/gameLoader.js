
import { getGameById } from "./gameRegistry.js";

let currentGame = null;

export async function loadGame(gameId) {
    const game = getGameById(gameId);

    if (!game) {
        console.error("بازی پیدا نشد:", gameId);
        return false;
    }

    try {
        if (currentGame?.module?.destroy) {
            currentGame.module.destroy();
        }

        const module = await import(game.module);

        if (typeof module.init === "function") {
            module.init();
        } else if (typeof module.initClicker === "function") {
            module.initClicker();
        }

        currentGame = {
            id: game.id,
            module
        };

        console.log("بازی اجرا شد:", game.name);
        return true;

    } catch (error) {
        console.error("خطا در اجرای بازی:", error);
        return false;
    }
}
