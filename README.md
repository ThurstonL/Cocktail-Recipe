# Cocktail & Mocktail Recipe App 🍹

A modern, responsive web application for discovering cocktail and mocktail recipes based on ingredients you have at home. Built with React, Vite, and Supabase.

## Features

-   **Ingredient Discovery**: Searchable autocomplete input to select ingredients from a curated database (Spirits, Mixers, Fresh, etc.).
-   **Smart Matching**: Finds recipes where you have *all* the required ingredients.
-   **Categorized Display**: Selected ingredients are grouped by category (e.g., Spirit, Sweetener, Fresh).
-   **Recipe Grouping**: Results are organized by base spirit (e.g., "Rum Cocktails", "Non-Alcoholic").
-   **Detailed Cards**: Recipes show precise ingredient measurements, instructions, and garnishes.
-   **Responsive Design**: Optimized for both desktop and mobile viewing.

## Tech Stack

-   **Frontend**: React 19, Vite
-   **Backend**: Supabase (PostgreSQL)
-   **Language**: JavaScript (ES Modules)
-   **Styling**: CSS Modules, Modern CSS Variables
-   **Containerization**: Docker, Nginx

## Prerequisites

-   Node.js (v18 or higher)
-   npm (v9 or higher)
-   A Supabase project (for backend data)

## 🚀 Running Locally

1.  **Clone the repository**:
    ```bash
    git clone <your-repo-url>
    cd ancient-meteor
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env` file in the root directory and add your Supabase credentials:
    ```env
    VITE_SUPABASE_URL=your_supabase_project_url
    VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Start the development server**:
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:5173`.

## 🐳 Running with Docker

You can containerize the application using the included Dockerfile. This builds the React app and serves it via Nginx.

1.  **Build the Docker image**:
    ```bash
    docker build -t cocktail-recipe-app .
    ```

2.  **Run the container**:
    You need to pass the environment variables at runtime or use a `.env` file.
    
    *Option A: Pass variables directly:*
    ```bash
    docker run -d -p 8080:80 \
      -e VITE_SUPABASE_URL=your_supabase_project_url \
      -e VITE_SUPABASE_ANON_KEY=your_supabase_anon_key \
      cocktail-recipe-app
    ```

    *Option B: Use a trusted .env file (ensure this is not in source control for public repos):*
    ```bash
    docker run -d -p 8080:80 --env-file .env cocktail-recipe-app
    ```

3.  **Access the App**:
    Open `http://localhost:8080` in your browser.

## Database Setup

This project uses Supabase. To set up your own instance:

1.  Create a new Supabase project.
2.  Run the seed SQL script located in `src/data/seed_50.sql` in your Supabase SQL Editor. This will:
    -   Create `recipes` and `ingredients` tables.
    -   Populate them with 50+ recipes and 100+ ingredients.
