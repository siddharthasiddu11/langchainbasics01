import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function runLlama() {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",   // ✔ updated model
      messages: [
        {
          role: "user",
          content: "Explain AI agents in simple terms."
        }
      ],
    });

    console.log(completion.choices[0].message.content);

  } catch (err) {
    console.error("Error:", err);
  }
}

runLlama();
