import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../services/supabase';
import styles from './IngredientInput.module.css';

export function IngredientInput({ onAdd, ingredients, onRemove }) {
    const [availableIngredients, setAvailableIngredients] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        const fetchIngredients = async () => {
            try {
                const { data, error } = await supabase.rpc('get_all_ingredients');
                if (error) throw error;
                // data array of { ingredient: "name", category: "Category" }
                setAvailableIngredients(data);
            } catch (err) {
                console.error('Error fetching ingredients:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchIngredients();
    }, []);

    useEffect(() => {
        if (inputValue.trim()) {
            const lowerInput = inputValue.toLowerCase();
            const filtered = availableIngredients.filter(item =>
                item.ingredient.toLowerCase().includes(lowerInput) &&
                !ingredients.some(ing => ing.name === item.ingredient)
            );
            setSuggestions(filtered);
            setShowSuggestions(true);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, [inputValue, availableIngredients, ingredients]);

    const addIngredient = (item) => {
        // Check if ingredient object or name string is passed
        const name = typeof item === 'string' ? item : item.ingredient;
        const category = typeof item === 'string'
            ? availableIngredients.find(i => i.ingredient === item)?.category || 'Other'
            : item.category;

        if (!ingredients.some(ing => ing.name === name)) {
            onAdd({ name, category }); // Pass object instead of string
            setInputValue('');
            setShowSuggestions(false);
            inputRef.current?.focus();
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            const exactMatch = suggestions.find(s => s.ingredient.toLowerCase() === inputValue.toLowerCase());
            if (exactMatch) {
                addIngredient(exactMatch);
            } else if (suggestions.length > 0) {
                addIngredient(suggestions[0]);
            }
        }
    };

    // Group selected ingredients by category
    const groupedIngredients = ingredients.reduce((acc, ing) => {
        const cat = ing.category || 'Other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(ing);
        return acc;
    }, {});

    return (
        <div className={styles.container}>
            <label htmlFor="ingredient-input" className={styles.label}>Add Ingredients:</label>
            <div className={styles.inputWrapper}>
                <div className={styles.autocompleteWrapper}>
                    <input
                        ref={inputRef}
                        id="ingredient-input"
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onFocus={() => inputValue && setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        placeholder="Type ingredient (e.g. mint)..."
                        className={styles.input}
                        disabled={loading}
                        autoComplete="off"
                    />
                    {showSuggestions && suggestions.length > 0 && (
                        <ul className={styles.suggestionsList}>
                            {suggestions.map((item) => (
                                <li key={item.ingredient} onClick={() => addIngredient(item)} className={styles.suggestionItem}>
                                    {item.ingredient} <span className={styles.suggestionMeta}>({item.category})</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <button
                    onClick={() => {
                        const match = availableIngredients.find(i => i.ingredient.toLowerCase() === inputValue.toLowerCase());
                        if (match) addIngredient(match);
                    }}
                    className={styles.addButton}
                    disabled={!inputValue}
                >
                    Add
                </button>
            </div>

            {/* Grouped Chips Display */}
            <div className={styles.groupedContainer}>
                {Object.entries(groupedIngredients).map(([category, items]) => (
                    <div key={category} className={styles.categoryGroup}>
                        <h4 className={styles.categoryTitle}>{category}</h4>
                        <div className={styles.chipContainer}>
                            {items.map((ing, index) => (
                                <span key={index} className={styles.chip}>
                                    {ing.name}
                                    <button onClick={() => onRemove(ing.name)} className={styles.removeButton}>×</button>
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
