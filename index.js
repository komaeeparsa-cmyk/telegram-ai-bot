import express from "express";
import axios from "axios";

const app = express();
app.use(express.json());

// 🔹 توکن ربات تلگرام — اینجا توکن خودتو بذار
const TELEGRAM_TOKEN = "8508410335:AAHhCnKncagE1TUCLR_if0fbUpVkASk5XPw";
const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_TOKEN}`;

// 🔹 API Key — اینجا API Key خودتو بذار
const OPENROUTER_API_KEY = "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";

// 🔹 وبهوک اصلی
app.post("/", async (req, res) => {
  try {
    const message = req.body.message;
    if (!message || !message.text) return res.sendStatus(200);

    const chatId = message.chat.id;
    const userText = message.text;

    // 1️⃣ درخواست به OpenRouter
    const aiResponse = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [{ role: "user", content: userText }],
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    const botReply = aiResponse.data.choices[0].message.content;

    // 2️⃣ ارسال پیام به تلگرام
    await axios.post(`${TELEGRAM_API}/sendMessage`, {
      chat_id: chatId,
      text: botReply,
    });

    res.sendStatus(200);

  } catch (error) {
    console.error(error.message);
    res.sendStatus(500);
  }
});

// سرور Render
app.listen(10000, () => console.log("Bot is running"));
