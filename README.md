# Chef Claude 👨‍🍳

A React-based recipe application that helps you discover delicious recipes based on the ingredients you have on hand.

## Features

- **Ingredient Input**: Add ingredients you have available
- **Recipe Generation**: Get personalized recipe suggestions based on your ingredients
- **Clean Interface**: Simple and intuitive user experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technologies Used

- React
- JavaScript (ES6+)
- CSS3
- HTML5

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Usage

1. Enter the ingredients you have available in the input field
2. Click "Add Ingredient" to add them to your list
3. Once you've added your ingredients, click "Get Recipe" to receive recipe suggestions
4. Browse through the generated recipes and start cooking!

## Project Structure

```
chefs-project/
├── src/
│   ├── components/
│   │   ├── ChefSection.jsx       # Main chef interface component
│   │   ├── ClaudeRecipe.jsx      # Recipe display component
│   │   ├── Header.jsx            # App header
│   │   ├── IngredientsList.jsx   # Ingredient list management
│   │   └── getRecipe.js          # Recipe fetching logic
│   ├── assets/
│   │   └── image/
│   │       └── chef.png          # Chef illustration
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Global styles
│   └── Main.jsx                  # Main layout component
├── server/
│   ├── ai.js                     # Groq AI integration
│   ├── index.js                  # Express server
│   ├── .env                      # Environment variables (not in git)
│   ├── package.json              # Server dependencies
│   └── package-lock.json
├── index.html
├── vite.config.js                # Vite configuration
├── package.json                  # Frontend dependencies
├── .gitignore
└── README.md
```

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

## Future Enhancements

- [ ] Save favorite recipes
- [ ] Filter recipes by cuisine type
- [ ] Dietary restrictions and preferences
- [ ] Shopping list generation
- [ ] Nutritional information display
- [ ] Recipe rating system

## Acknowledgments

- Recipe data provided by [Your API Source]
- Inspiration from home cooks everywhere

## Note

- inside .env add your Groq Api Key

Made by VISHNU M V 