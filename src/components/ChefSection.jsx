import React from "react"
import IngredientsList from "./IngredientsList"
import ClaudeRecipe from "./ClaudeRecipe"
import { getRecipeFromChefClaude } from "./getRecipe"

export default function Main() {
  const [ingredients, setIngredients] = React.useState([])
  const [recipe, setRecipe] = React.useState("")
  const [isLoading, setIsLoading] = React.useState(false)

  function addIngredient(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newIngredient = formData.get("ingredient")?.trim()
    if (!newIngredient) return

    setIngredients(prev => [...prev, newIngredient])
    e.target.reset()
  }

  async function getRecipe() {
    setIsLoading(true)
    try {
      const recipeMarkdown = await getRecipeFromChefClaude(ingredients)
      setRecipe(recipeMarkdown)
    } catch (error) {
      console.error("Error fetching recipe:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main>
      <div className="ingredient-wrapper">
        <form onSubmit={addIngredient} className="ingredient-form">
          <input
            type="text"
            placeholder="e.g. oregano"
            name="ingredient"
          />
          <button>Add ingredient</button>
        </form>

        {ingredients.length > 0 && (
          <IngredientsList
            ingredients={ingredients}
            getRecipe={getRecipe}
            isLoading={isLoading} 
          />
        )}

        {recipe && <ClaudeRecipe recipe={recipe} />}
      </div>
    </main>
  )
}

