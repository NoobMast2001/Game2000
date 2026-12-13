
import { loadGame } from "./core/gameLoader.js";

// Telegram Mini App
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

// Load Clicker
loadGame("clicker");
