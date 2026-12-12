
import asyncio
import os

from aiogram import Bot, Dispatcher
from aiogram.filters import CommandStart
from aiogram.types import (
    Message,
    ReplyKeyboardMarkup,
    KeyboardButton,
    WebAppInfo
)
from aiogram.client.session.aiohttp import AiohttpSession
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

TOKEN = os.getenv("BOT_TOKEN")

if not TOKEN:
    raise ValueError("BOT_TOKEN not found in .env")

# Game settings
GAME_URL = "https://game2000-1yw1.netlify.app"
# Bot connection
PROXY = os.getenv("PROXY")

if PROXY:
    session = AiohttpSession(proxy=PROXY)
else:
    session = AiohttpSession()

bot = Bot(token=TOKEN, session=session)

dp = Dispatcher()


# Start command
@dp.message(CommandStart())
async def start(message: Message):

    keyboard = ReplyKeyboardMarkup(
        keyboard=[
            [
                KeyboardButton(
                    text="🎮 شروع بازی",
                    web_app=WebAppInfo(url=GAME_URL)
                )
            ]
        ],
        resize_keyboard=True
    )

    await message.answer(
        "سلام! 👋\nبه Game2000 خوش اومدی!\n\nبرای ورود به بازی روی دکمه زیر بزن.",
        reply_markup=keyboard
    )


# Run bot
async def main():
    print("Game2000 is running...")
    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
