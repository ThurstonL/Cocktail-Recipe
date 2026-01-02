import React from 'react';
import { RecipeCard } from './RecipeCard';
import styles from './RecipeList.module.css';

export function RecipeList({ recipes }) {
    if (recipes.length === 0) {
        return (
            <div className={styles.emptyState}>
                <p>No recipes found! Try adding more ingredients.</p>
            </div>
        );
    }

    // Group recipes by base_spirit
    const groupedRecipes = recipes.reduce((acc, recipe) => {
        const spirit = recipe.base_spirit || 'Other';
        if (!acc[spirit]) acc[spirit] = [];
        acc[spirit].push(recipe);
        return acc;
    }, {});

    // Sort spirits alphabetically, but maybe put Non-Alcoholic last or first? 
    // Let's just do alphabetical for now.
    const sortedSpirits = Object.keys(groupedRecipes).sort();

    return (
        <div className={styles.container}>
            {sortedSpirits.map(spirit => (
                <div key={spirit} className={styles.group}>
                    <h2 className={styles.groupTitle}>{spirit} Cocktails</h2>
                    <div className={styles.grid}>
                        {groupedRecipes[spirit].map((recipe) => (
                            <RecipeCard key={recipe.id} recipe={recipe} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
