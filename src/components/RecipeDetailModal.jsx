import React from "react";
import { parseIngredients } from "../utils/parseIngredients";

export default function RecipeDetailModal({ meal, onClose }) {
  const ingredients = parseIngredients(meal);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose}></div>

      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full z-10 overflow-auto max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold">{meal.strMeal}</h2>
          <button onClick={onClose} className="text-slate-600 px-3 py-1 rounded hover:bg-slate-100">Close</button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <img src={meal.strMealThumb} alt={meal.strMeal} className="rounded-lg w-full object-cover" />
            <div className="mt-4 text-sm text-slate-600">
              <div><span className="font-semibold">Category:</span> {meal.strCategory || "—"}</div>
              <div className="mt-2"><span className="font-semibold">Area:</span> {meal.strArea || "—"}</div>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-2">Ingredients</h3>
            <ul className="list-disc list-inside mb-4">
              {ingredients.map((it, idx) => (
                <li key={idx} className="text-slate-700">{it}</li>
              ))}
            </ul>

            <h3 className="text-lg font-semibold mb-2">Instructions</h3>
            <p className="whitespace-pre-line text-slate-700 mb-4">{meal.strInstructions || "No instructions provided."}</p>

            {meal.strYoutube && (
              <div className="mb-2">
                <a href={meal.strYoutube} target="_blank" rel="noreferrer" className="underline text-sky-600">
                  Watch on YouTube
                </a>
              </div>
            )}

            {meal.strSource && (
              <div>
                <a href={meal.strSource} target="_blank" rel="noreferrer" className="underline text-sky-600">
                  Source link
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
