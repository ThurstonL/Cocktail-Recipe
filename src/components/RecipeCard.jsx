import React from 'react';
import styles from './RecipeCard.module.css';

export function RecipeCard({ recipe, missingIngredients = [] }) {
    const isCocktail = recipe.type === 'cocktail';

    return (
        <div className={styles.card}>
            <div className={`${styles.badge} ${isCocktail ? styles.cocktail : styles.mocktail}`}>
                {recipe.type}
            </div>
            <h3 className={styles.title}>{recipe.name}</h3>
            <div className={styles.section}>
                <h4>Ingredients</h4>
                <ul className={styles.list}>
                    {recipe.ingredients.map((ing, i) => {
                        const quantity = recipe.measurements?.[ing];
                        return (
                            <li key={i} className={missingIngredients.includes(ing) ? styles.missing : ''}>
                                {quantity ? `${quantity} ${ing}` : ing}
                                {missingIngredients.includes(ing) && ' (missing)'}
                            </li>
                        );
                    })}
                </ul>
            </div>
            <div className={styles.section}>
                <h4>Instructions</h4>
                <p className={styles.text}>{recipe.instructions}</p>
            </div>
            {recipe.garnish && (
                <div className={styles.garnish}>
                    <strong>Garnish:</strong> {recipe.garnish}
                </div>
            )}
        </div>
    );
}
