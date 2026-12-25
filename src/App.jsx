
import { useEffect, useState } from 'react';
import {
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';

import TextField from '@mui/material/TextField';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Container from '@mui/material/Container';

import RecipeDetails from './pages/RecipeDetails';
import Favourites from './pages/Favourites';

import './App.css';

function Home() {
  const [search, setSearch] = useState('chicken');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [favourites, setFavourites] = useState(() => {
    return JSON.parse(localStorage.getItem('favourites') || '[]');
  });

  const navigate = useNavigate();

  const categories = [
    'Chicken',
    'Pasta',
    'Seafood',
    'Vegetarian',
    'Dessert'
  ];

  useEffect(() => {
    const fetchRecipes = async () => {
      if (!search.trim()) {
        setRecipes([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
       const isCategory = categories.some(
        (category) => category.toLowerCase() === search.trim().toLowerCase()
          );

      const apiUrl = isCategory
         ? `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(search)}`
        : `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(search)}`;

      const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error('Unable to load recipes.');
        }

        const data = await response.json();
        setRecipes(data.meals || []);
      } catch (err) {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [search]);

  const addFavourite = (recipe) => {
    const alreadySaved = favourites.some(
      (item) => item.idMeal === recipe.idMeal
    );

    if (alreadySaved) {
      alert('This recipe is already in your favourites!');
      return;
    }

    const updatedFavourites = [...favourites, recipe];

    setFavourites(updatedFavourites);

    localStorage.setItem(
      'favourites',
      JSON.stringify(updatedFavourites)
    );

    alert('Recipe added to favourites!');
  };

  return (
    <div className="app">

      {/* Navigation */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            🍳 RecipeHub
          </Typography>

          <Button
            component={Link}
            to="/favourites"
            color="inherit"
            variant="outlined"
          >
            ❤️ Favourites ({favourites.length})
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-text">
            <span className="hero-label">
              YOUR DAILY FOOD INSPIRATION
            </span>

            <h1>
              Discover recipes.
              <br />
              Create something <span>delicious.</span>
            </h1>

            <p>
              Find your next favourite meal with simple recipes,
              fresh ideas and delicious inspiration.
            </p>

            <Button
              variant="contained"
              onClick={() =>
                document.getElementById('discover-recipes')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Explore Recipes →
            </Button>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
              alt="Fresh and delicious food"
            />
          </div>
        </section>

        {/* Discover Section */}
        <section id="discover-recipes" className="discover-section">

          <span className="hero-label">FIND YOUR NEXT MEAL</span>

          <h2>What are you craving today?</h2>

          <TextField
            fullWidth
            label="Search recipes"
            placeholder="Try chicken, pasta or pizza"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            error={search.trim().length === 0}
            helperText={
              search.trim().length === 0
                ? 'Please enter a recipe name.'
                : 'Search for your favourite food!'
            }
          />

          {/* Categories */}
          <h3 className="category-heading">
            Explore Categories
          </h3>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category}
                className="category-button"
                onClick={() => setSearch(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Recipes */}
          <div className="section-heading">
            <h2>Popular Recipes</h2>
            <span>Discover something delicious ✨</span>
          </div>

          {loading && <p>Loading delicious recipes...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && recipes.length === 0 && (
            <p>No recipes found. Try another search!</p>
          )}

          <div className="recipe-grid">

            {recipes.map((recipe) => (
              <Card key={recipe.idMeal} className="premium-card">

                <div className="recipe-image-wrapper">

                  <CardMedia
                    component="img"
                    image={recipe.strMealThumb}
                    alt={recipe.strMeal}
                  />

                  <button
                    className="heart-button"
                    onClick={() => addFavourite(recipe)}
                    aria-label="Add to favourites"
                  >
                    {favourites.some(
                      (item) => item.idMeal === recipe.idMeal
                    ) ? '❤️' : '♡'}
                  </button>

                </div>

                <CardContent>

                  <span className="recipe-category">
                    {recipe.strCategory || 'Delicious'}
                  </span>

                  <Typography variant="h6">
                    {recipe.strMeal}
                  </Typography>

                  <Typography className="recipe-description">
                    A delicious meal waiting for you to discover.
                  </Typography>

                </CardContent>

                <CardActions>
                  <div className="card-actions">

                    <Button
                      variant="contained"
                      fullWidth
                      onClick={() =>
                        navigate(`/recipe/${recipe.idMeal}`)
                      }
                    >
                      View Recipe →
                    </Button>

                  </div>
                </CardActions>

              </Card>
            ))}

          </div>
        </section>

      </Container>

      {/* Footer */}
      <footer className="footer">
        <h2>🍳 RecipeHub</h2>
        <p>Made with love for food lovers.</p>
        <p>© 2026 RecipeHub. All rights reserved.</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recipe/:id" element={<RecipeDetails />} />
      <Route path="/favourites" element={<Favourites />} />
    </Routes>
  );
}

export default App;


