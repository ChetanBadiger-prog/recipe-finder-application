const express = require('express');
const path = require('path');
const recipeController = require('./controllers/recipeController');

const app = express();
const PORT = process.env.PORT || 3000;

// Set up EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', recipeController.index);
app.get('/search', recipeController.search);
app.get('/recipe/:id', recipeController.show);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { message: 'Page not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Recipe Finder app listening on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to view the application`);
});
