const recipeModel = require('../models/recipeModel');

const recipeController = {
  // Display home page with all recipes
  index: (req, res) => {
    const recipes = recipeModel.getAllRecipes();
    const categories = recipeModel.getCategories();
    res.render('index', { 
      recipes, 
      categories,
      searchQuery: ''
    });
  },

  // Handle search functionality
  search: (req, res) => {
    const searchQuery = req.query.q || '';
    const recipes = recipeModel.searchRecipes(searchQuery);
    const categories = recipeModel.getCategories();
    res.render('index', { 
      recipes, 
      categories,
      searchQuery
    });
  },

  // Display single recipe details
  show: (req, res) => {
    const recipeId = req.params.id;
    const recipe = recipeModel.getRecipeById(recipeId);
    
    if (!recipe) {
      return res.status(404).render('404', { message: 'Recipe not found' });
    }
    
    res.render('recipe', { recipe });
  }
};

module.exports = recipeController;
