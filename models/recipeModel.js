const fs = require('fs');
const path = require('path');

class RecipeModel {
  constructor() {
    this.recipesPath = path.join(__dirname, '../data/recipes.json');
    this.recipes = this.loadRecipes();
  }

  loadRecipes() {
    try {
      const data = fs.readFileSync(this.recipesPath, 'utf8');
      return JSON.parse(data).recipes;
    } catch (error) {
      console.error('Error loading recipes:', error);
      return [];
    }
  }

  getAllRecipes() {
    return this.recipes;
  }

  getRecipeById(id) {
    return this.recipes.find(recipe => recipe.id === parseInt(id));
  }

  searchRecipes(query) {
    if (!query) {
      return this.recipes;
    }
    
    const searchTerm = query.toLowerCase();
    return this.recipes.filter(recipe => 
      recipe.name.toLowerCase().includes(searchTerm) ||
      recipe.category.toLowerCase().includes(searchTerm) ||
      recipe.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(searchTerm)
      )
    );
  }

  getCategories() {
    const categories = [...new Set(this.recipes.map(recipe => recipe.category))];
    return categories.sort();
  }
}

module.exports = new RecipeModel();
