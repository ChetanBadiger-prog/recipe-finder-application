# Recipe Finder Application

A full-stack web application built with Node.js and Express.js that allows users to search and view recipes dynamically using EJS templating and JSON-based data storage. The project demonstrates server-side rendering, routing, and handling user input in a simple MVC-style architecture.

## Features

- 🔍 **Recipe Search**: Search recipes by name, category, or ingredients
- 📖 **Recipe Details**: View detailed recipe information including ingredients and step-by-step instructions
- 🏷️ **Category Filtering**: Browse recipes by categories (Italian, Indian, Salad, Dessert, etc.)
- 📱 **Responsive Design**: Mobile-friendly interface
- 🎨 **Modern UI**: Clean and intuitive user interface with gradient themes

## Technology Stack

- **Backend**: Node.js, Express.js
- **Templating**: EJS (Embedded JavaScript)
- **Data Storage**: JSON file
- **Architecture**: MVC (Model-View-Controller) pattern

## Project Structure

```
recipe-finder-application/
├── data/
│   └── recipes.json          # JSON database with recipe data
├── models/
│   └── recipeModel.js        # Data model for recipe operations
├── controllers/
│   └── recipeController.js   # Controller for handling routes
├── views/
│   ├── partials/
│   │   ├── header.ejs        # Reusable header partial
│   │   └── footer.ejs        # Reusable footer partial
│   ├── index.ejs             # Home page with recipe list
│   ├── recipe.ejs            # Recipe detail page
│   └── 404.ejs               # Error page
├── public/
│   └── css/
│       └── styles.css        # Stylesheet
├── server.js                 # Main Express server
└── package.json              # Project dependencies
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/ChetanBadiger-prog/recipe-finder-application.git
cd recipe-finder-application
```

2. Install dependencies:
```bash
npm install
```

3. Start the application:
```bash
npm start
```

Or use nodemon for development:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

### Home Page
- View all available recipes in a grid layout
- Use the search bar to find recipes by name, category, or ingredient
- Click on category tags to filter recipes by category

### Recipe Details
- Click "View Recipe" button on any recipe card
- View complete ingredient list and cooking instructions
- Navigate back to home page using the "Back to All Recipes" button

## API Routes

- `GET /` - Home page with all recipes
- `GET /search?q=<query>` - Search recipes by query
- `GET /recipe/:id` - View specific recipe details

## MVC Architecture

### Model (`models/recipeModel.js`)
- Handles data operations (loading, searching, filtering)
- Provides methods to interact with recipe data
- Implements search functionality across multiple fields

### View (EJS Templates in `views/`)
- Server-side rendering using EJS
- Dynamic content based on user input
- Reusable partials for header and footer

### Controller (`controllers/recipeController.js`)
- Handles HTTP requests and responses
- Coordinates between Model and View
- Implements route logic

## Sample Recipes

The application comes with 8 sample recipes:
1. Spaghetti Carbonara (Italian)
2. Chicken Tikka Masala (Indian)
3. Caesar Salad (Salad)
4. Chocolate Chip Cookies (Dessert)
5. Vegetable Stir Fry (Asian)
6. Beef Tacos (Mexican)
7. Greek Salad (Salad)
8. Pancakes (Breakfast)

## Contributing

Feel free to fork this repository and submit pull requests for any improvements.

## License

ISC