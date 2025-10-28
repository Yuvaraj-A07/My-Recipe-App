import React from "react";

export default function RecipeCard({ meal, onOpen }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden cursor-pointer" onClick={onOpen}>
      <div className="h-48 md:h-40 w-full overflow-hidden">
        <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-slate-800">{meal.strMeal}</h3>
      </div>
    </div>
  );
}
