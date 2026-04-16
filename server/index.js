const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3003;

// init Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// test route
app.get("/", (req, res) => {
  res.send({ message: "Gemini server running 🚀" });
});

// chat route
app.post("/", async (req, res) => {
  try {
    const { messages } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-3.1-flash-lite-preview", // ✅ MOST STABLE
    });

    const chatHistory = messages
      .filter((msg) => msg.content && msg.content.trim() !== "")
      .map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

    const chat = model.startChat({
      history: chatHistory,
    });

    const lastMessage =
      messages[messages.length - 1]?.content || "Hello";

    const result = await chat.sendMessage(lastMessage);
    const response = await result.response;

    res.json({
      message: response.text(),
    });

  } catch (error) {
    console.error("🔥 ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});