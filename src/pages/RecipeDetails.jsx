
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import './RecipeDetails.css';

function RecipeDetails() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        if (!response.ok) {
          throw new Error('Could not load recipe.');
        }

        const data = await response.json();

        if (!data.meals || data.meals.length === 0) {
          throw new Error('Recipe not found.');
        }

        setRecipe(data.meals[0]);
      } catch (err) {
        setError('Unable to load this recipe. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return <div className="details-message">Loading your delicious recipe...</div>;
  }

  if (error || !recipe) {
    return (
      <div className="details-message">
        <h2>{error || 'Recipe not found.'}</h2>
        <Button component={Link} to="/" variant="contained">
          Back to Home
        </Button>
      </div>
    );
  }

  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push({
        ingredient,
        measure: measure || ''
      });
    }
  }

  // Clean and organize recipe instructions.
  const instructions = (recipe.strInstructions || '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((step) => step.trim())
    .filter((step) => step.length > 0)
    .filter((step) => !/^step\s*\d+\s*:?\s*$/i.test(step));

  return (
    <div className="details-page">
      <Container maxWidth="lg">
        <div className="details-topbar">
          <Link to="/" className="details-back-link">
            ← Back to Recipes
          </Link>

          <span className="details-brand">🍳 RecipeHub</span>
        </div>

        <section className="details-hero">
          <div className="details-hero-image">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
          </div>

          <div className="details-hero-content">
            <span className="details-label">
              {recipe.strCategory || 'DELICIOUS RECIPE'}
            </span>

            <h1>{recipe.strMeal}</h1>

            <p>
              Discover the ingredients and simple steps to prepare
              this delicious meal at home.
            </p>

            <div className="details-tags">
              <span>🍽️ {recipe.strCategory || 'Meal'}</span>
              <span>🌍 {recipe.strArea || 'International'}</span>
            </div>

            {recipe.strYoutube && (
              <Button
                variant="contained"
                href={recipe.strYoutube}
                target="_blank"
                rel="noreferrer"
                sx={{ marginTop: 3 }}
              >
                ▶ Watch Cooking Video
              </Button>
            )}
          </div>
        </section>

        <section className="details-content">
          <div className="ingredients-panel">
            <span className="details-label">WHAT YOU NEED</span>
            <h2>Ingredients</h2>
            <p className="details-subtitle">
              Everything you need to prepare this recipe.
            </p>

            <div className="ingredient-list">
              {ingredients.map((item, index) => (
                <div className="ingredient-item" key={index}>
                  <span className="ingredient-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span>{item.ingredient}</span>

                  <strong>{item.measure}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="instructions-panel">
            <span className="details-label">LET'S START COOKING</span>
            <h2>Cooking Instructions</h2>
            <p className="details-subtitle">
              Follow these steps to make your meal.
            </p>

            <div className="instructions-text">
              {instructions.map((step, index) => (
                <div className="instruction-step" key={index}>
                  <span className="step-number">{index + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="details-bottom">
          <h2>Ready to cook something delicious?</h2>
          <p>Explore more recipes and find your next favourite meal.</p>
          <Button component={Link} to="/" variant="contained">
            Explore More Recipes →
          </Button>
        </div>
      </Container>
    </div>
  );
}

export default RecipeDetails;
