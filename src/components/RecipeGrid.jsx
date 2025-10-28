import React from "react";
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes = [], onOpen }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {recipes.map((r) => (
        <RecipeCard key={r.idMeal} meal={r} onOpen={() => onOpen(r.idMeal)} />
      ))}
    </div>
  );
}
