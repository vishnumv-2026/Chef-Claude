import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { getRecipeFromChefClaude } from "./ai.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/recipe/claude", async (req, res) => {
  try {
    console.log("📥 Received ingredients:", req.body.ingredients); // Debug log
    const { ingredients } = req.body;
    
    if (!ingredients || ingredients.length === 0) {
      return res.status(400).json({ error: "No ingredients provided" });
    }
    
    const recipe = await getRecipeFromChefClaude(ingredients);
    console.log("✅ Recipe generated successfully"); // Debug log
    res.json({ recipe });
  } catch (err) {
    console.error("❌ Error details:", err.message); // Better error log
    console.error(err); // Full error
    res.status(500).json({ error: "Failed to generate recipe" });
  }
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});