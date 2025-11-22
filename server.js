import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 Ahiya tamari API key mukvani
const client = new OpenAI({
  apiKey: "YOUR_API_KEY_HERE",
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message || "";

  const yanaSystemPrompt = `
You are YANA, a very soft, calm AI friend.
Reply in simple Gujarati + thodi Hinglish.
Always gentle, never rude. Help with stress,
overthinking, breakup, & sadness.
`;

  try {
    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        { role: "system", content: yanaSystemPrompt },
        { role: "user", content: userMessage }
      ]
    });

    const text = response.output[0].content[0].text;
    res.json({ reply: text });

  } catch (err) {
    console.error(err);
    res.json({ reply: "Oops… YANA ne thodi taklif thai 😔" });
  }
});

app.listen(3000, () => {
  console.log("YANA backend running at http://localhost:3000");
});
