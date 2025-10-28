import React, { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeGrid from "./components/RecipeGrid";
import RecipeDetailModal from "./components/RecipeDetailModal";
import { fetchRandomPool, fetchByIngredient, fetchMealById } from "./api/theMealApi";

export default function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMeal, setSelectedMeal] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // On mount, get random pool (initial cards)
  useEffect(() => {
    loadRandom();
  }, []);

  async function loadRandom() {
    setLoading(true);
    setError(null);
    try {
      const pool = await fetchRandomPool(12); // try to return 12 items
      setRecipes(pool);
    } catch (err) {
      setError("Could not load recipes. Try again later.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(ingredient) {
    if (!ingredient || !ingredient.trim()) return;
    setQuery(ingredient);
    setLoading(true);
    setError(null);
    try {
      const res = await fetchByIngredient(ingredient.trim());
      if (!res || res.length === 0) {
        setRecipes([]);
        setError(`No recipes found for "${ingredient}". Try another ingredient.`);
      } else {
        setRecipes(res);
      }
    } catch (err) {
      setError("Network error or API error. Try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }

  async function openMealDetail(id) {
    setLoading(true);
    setError(null);
    try {
      const meal = await fetchMealById(id);
      setSelectedMeal(meal);
      setShowModal(true);
    } catch (err) {
      setError("Failed to load recipe details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Recipe Ideas</h1>
      {/* <h1 className="text-4xl font-bold text-blue-600">Tailwind Working!</h1> */}


      <SearchBar
        placeholder="Enter your main ingredient (e.g., tomato, chicken)..."
        onSearch={handleSearch}
        onClear={() => {
          setQuery("");
          loadRandom();
        }}
      />

      <div className="w-full max-w-6xl mt-6">
        {error && (
          <div className="bg-red-100 text-red-800 p-3 rounded mb-4">
            {error}
          </div>
        )}

        {loading && (
          <div className="text-center py-8 text-slate-600">Loading...</div>
        )}

        {!loading && recipes && recipes.length > 0 && (
          <>
            <h2 className="text-xl font-semibold mb-4 text-slate-700">
              {query ? `Results for "${query}"` : "Discover recipes"}
            </h2>
            <RecipeGrid recipes={recipes} onOpen={openMealDetail} />
          </>
        )}

        {!loading && recipes && recipes.length === 0 && !error && (
          <div className="text-center py-12 text-slate-600">
            No recipes to show. Try searching for a common ingredient like "eggs" or "rice".
          </div>
        )}
      </div>

      {showModal && selectedMeal && (
        <RecipeDetailModal
          meal={selectedMeal}
          onClose={() => {
            setShowModal(false);
            setSelectedMeal(null);
          }}
        />
      )}

      <footer className="mt-10 text-sm text-slate-500">Data from TheMealDB</footer>
    </div>
  );
}
