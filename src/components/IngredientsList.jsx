export default function IngredientsList({ ingredients, getRecipe, isLoading}) {
  return (
    <section>
      <h2>Ingredients on Hand:</h2>

      <ul className="ingredient-list" aria-live="polite">
        {ingredients.map(ingredient => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>

      {ingredients.length > 3 && (
        <div className="get-recipe-container">
          <div>
            <h3>Ready for recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button onClick={getRecipe} disabled={isLoading}>{isLoading ? "Generating recipe..." : "Get a recipe"}</button>
        </div>
      )}
    </section>
  )
}
