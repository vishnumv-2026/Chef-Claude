import Groq from "groq-sdk";
import dotenv from "dotenv";
import process from "process";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Remove VITE_ prefix
});

export async function getRecipeFromChefClaude(ingredients) {
  const prompt = `Create a detailed recipe using these ingredients: ${ingredients.join(", ")}`;

  const chatCompletion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: "You are a helpful recipe assistant." },
      { role: "user", content: prompt },
    ],
  });

  return chatCompletion.choices[0].message.content;
}