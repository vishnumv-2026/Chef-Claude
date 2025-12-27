export async function getRecipeFromChefClaude(ingredients) {
  const response = await fetch("http://localhost:3000/api/recipe/claude", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ ingredients }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch recipe");
  }

  const data = await response.json();
  return data.recipe;
}

