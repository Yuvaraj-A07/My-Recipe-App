export function parseIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      const m = measure && measure.trim() ? `${measure.trim()} ${ing.trim()}` : ing.trim();
      ingredients.push(m);
    }
  }
  return ingredients;
}
