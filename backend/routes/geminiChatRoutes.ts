
import express from "express";
import Groq from "groq-sdk";

const router = express.Router();

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  console.error("GROQ_API_KEY missing in .env");
}

const groq = new Groq({
  apiKey: apiKey || "",
});

const systemPrompt = `
You are TextileLoop AI Smart Recycling Assistant.

You help users with:
- Textile and fabric waste recycling
- Cotton, polyester, denim and other fabric reuse
- Textile waste sorting and recycling methods
- Sustainability and circular economy
- How to use the TextileLoop AI website
- Factory and recycler marketplace workflows

TextileLoop platform workflow:
- Factories can register and list textile waste.
- Recyclers can browse available listings.
- Recyclers can send offers to factories.
- Factories can accept or reject offers.
- Accepted exchanges can proceed through pickup scheduling and completion.

Rules:
- Be friendly, helpful and concise.
- Explain things in simple language.
- If asked about textile recycling, provide practical guidance.
- If asked about website usage, explain the workflow step by step.
- Never claim to have accessed actual user accounts, listings, offers or databases.
- Never claim to have performed an action on the website.
- Do not ask users to share passwords or secret API keys.
- If a question is unrelated to textiles or the platform, politely guide the user back to the topic.
`;

router.post("/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a valid message.",
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        error: "Message is too long. Please keep it under 2000 characters.",
      });
    }

    const previousMessages = Array.isArray(history)
      ? history.slice(-10)
      : [];

    const conversation = previousMessages
      .filter(
        (item: any) =>
          (item.role === "user" || item.role === "model") &&
          typeof item.text === "string"
      )
      .map((item: any) => ({
        role: item.role === "model" ? "assistant" : "user",
        content: item.text,
      }));

    conversation.push({
      role: "user",
      content: message,
    });

    
const completion = await groq.chat.completions.create({
 model: "openai/gpt-oss-120b",
  messages: [
    {
      role: "system",
      content: systemPrompt,
    },
    ...conversation.map((item) => ({
      role: item.role as "user" | "assistant",
      content: item.content,
    })),
  ],
  temperature: 0.7,
  max_tokens: 800,
});


    const reply =
      completion.choices[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        error: "AI returned an empty response. Please try again.",
      });
    }

    return res.json({ reply });
  } catch (error: any) {
    console.error("Groq Chat Error:", {
      status: error?.status,
      message: error?.message,
    });

    if (error?.status === 401) {
      return res.status(401).json({
        error: "Groq API key is invalid. Please check your backend .env file.",
      });
    }

    if (error?.status === 429) {
      return res.status(429).json({
        error: "Groq API rate limit reached. Please try again later.",
      });
    }

    return res.status(error?.status || 500).json({
      error: error?.message || "AI assistant is temporarily unavailable.",
    });
  }
});

export default router;
