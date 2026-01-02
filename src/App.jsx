import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from './services/supabase';
import { IngredientInput } from './components/IngredientInput';
import { RecipeList } from './components/RecipeList';
import './App.css';

function App() {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ingredients is now an array of objects { name, category }

  const fetchRecipes = useCallback(async (currentIngredients) => {
    if (currentIngredients.length === 0) {
      setRecipes([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Create array of just ingredient names for the query
      const ingredientNames = currentIngredients.map(i => i.name);

      // Find recipes where the recipe's ingredients are contained by the user's ingredients
      const { data, error: sbError } = await supabase
        .from('recipes')
        .select('*')
        .containedBy('ingredients', ingredientNames);

      if (sbError) throw sbError;

      // Sort by number of ingredients (more complex recipes first)
      const sorted = (data || []).sort((a, b) => b.ingredients.length - a.ingredients.length);
      setRecipes(sorted);
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError('Failed to load recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const addIngredient = (ingObj) => {
    // ingObj is { name, category }
    if (!ingredients.some(i => i.name === ingObj.name)) {
      const newIngredients = [...ingredients, ingObj];
      setIngredients(newIngredients);
      fetchRecipes(newIngredients);
    }
  };

  const removeIngredient = (ingName) => {
    const newIngredients = ingredients.filter((i) => i.name !== ingName);
    setIngredients(newIngredients);
    fetchRecipes(newIngredients);
  };

  useEffect(() => {
    // Initial fetch if we had persisted state, but for now we start empty
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 style={{ color: 'var(--primary-color)', marginBottom: '0.5rem' }}>Mix & Match</h1>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          Enter your ingredients to discover cocktail & mocktail recipes.
        </p>
      </header>

      <main>
        <section>
          <IngredientInput
            ingredients={ingredients}
            onAdd={addIngredient}
            onRemove={removeIngredient}
          />
        </section>

        <section>
          {loading && <div style={{ textAlign: 'center', padding: '2rem' }}>Shaking things up...</div>}
          {error && <div style={{ color: 'red', textAlign: 'center', marginBottom: '1rem' }}>{error}</div>}
          {!loading && !error && ingredients.length > 0 && (
            <div style={{ marginBottom: '1rem', color: '#888' }}>
              Found {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} you can make!
            </div>
          )}
          {!loading && <RecipeList recipes={recipes} />}
        </section>
      </main>
    </div>
  );
}

export default App;
