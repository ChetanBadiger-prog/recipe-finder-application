const express = require('express');
const path = require('path');
const app = express();
const recipesRoutes = require('./routes/recipes');
app.use('/recipes', recipesRoutes);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
app.use('/', require('./routes/index'));
app.use('/recipes', require('./routes/recipes'));
app.get('/recipes/ingredient-based/:cuisine', (req,res) => {
    const cuisine = req.params.cuisine;
    const ingredients = req.query.ingredients;
    console.log("cuisine:",cuisine);
    res.render('ingredient-based',{ cuisine });
});
//serve for home page or option
app.get('/', (req,res) => { res.render('option', { cuisine: ''})})
//star


// Server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));