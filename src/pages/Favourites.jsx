
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Container from '@mui/material/Container';

function Favourites() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const savedRecipes = JSON.parse(
      localStorage.getItem('favourites') || '[]'
    );

    setFavourites(savedRecipes);
  }, []);

  const removeFavourite = (id) => {
    const updatedFavourites = favourites.filter(
      (recipe) => recipe.idMeal !== id
    );

    setFavourites(updatedFavourites);

    localStorage.setItem(
      'favourites',
      JSON.stringify(updatedFavourites)
    );
  };

  return (
    <div className="app">

      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            🍳 RecipeHub
          </Typography>

          <Button
            component={Link}
            to="/"
            color="inherit"
            variant="outlined"
          >
            Home
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ paddingTop: 5, paddingBottom: 5 }}>

        <span className="hero-label">YOUR PERSONAL COLLECTION</span>

        <Typography variant="h4" sx={{ fontWeight: 'bold', marginTop: 1 }}>
          ❤️ My Favourite Recipes
        </Typography>

        <Typography color="text.secondary" sx={{ marginTop: 1, marginBottom: 4 }}>
          All your saved delicious recipes in one place.
        </Typography>

        {favourites.length === 0 ? (
          <div className="empty-favourites">
            <div className="empty-icon">🍽️</div>

            <h2>No favourites yet!</h2>

            <p>
              Explore delicious recipes and save the ones you love.
            </p>

            <Button
              component={Link}
              to="/"
              variant="contained"
            >
              Discover Recipes
            </Button>
          </div>
        ) : (

          <div className="recipe-grid">

            {favourites.map((recipe) => (
              <Card key={recipe.idMeal} className="premium-card">

                <CardMedia
                  component="img"
                  image={recipe.strMealThumb}
                  alt={recipe.strMeal}
                />

                <CardContent>
                  <span className="recipe-category">
                    {recipe.strCategory || 'Delicious'}
                  </span>

                  <Typography variant="h6">
                    {recipe.strMeal}
                  </Typography>

                  <Typography className="recipe-description">
                    One of your saved favourite meals.
                  </Typography>
                </CardContent>

                <CardActions>
                  <div className="card-actions">

                    <Button
                      component={Link}
                      to={`/recipe/${recipe.idMeal}`}
                      variant="contained"
                      fullWidth
                    >
                      View Recipe →
                    </Button>

                    <Button
                      variant="outlined"
                      color="error"
                      fullWidth
                      onClick={() => removeFavourite(recipe.idMeal)}
                    >
                      Remove Favourite
                    </Button>

                  </div>
                </CardActions>

              </Card>
            ))}

          </div>
        )}

      </Container>

    </div>
  );
}

export default Favourites;

