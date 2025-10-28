import axios from "axios";

const BASE = "https://www.themealdb.com/api/json/v1/1";

/**
 * fetch meals that include the ingredient (filter)
 * returns array of { idMeal, strMeal, strMealThumb }
 */
export async function fetchByIngredient(ingredient) {
  const url = `${BASE}/filter.php?i=${encodeURIComponent(ingredient)}`;
  const res = await axios.get(url, { timeout: 8000 });
  return res.data && res.data.meals ? res.data.meals : [];
}

/**
 * lookup full meal by id
 * returns full meal object or null
 */
export async function fetchMealById(id) {
  const url = `${BASE}/lookup.php?i=${encodeURIComponent(id)}`;
  const res = await axios.get(url, { timeout: 8000 });
  return res.data && res.data.meals ? res.data.meals[0] : null;
}

/**
 * Try to fetch a large pool to pick random items.
 * First try search.php?s= (may return many), else fallback to calling random.php multiple times.
 * Return up to `count` unique meals (each with full detail).
 */
export async function fetchRandomPool(count = 9) {
  // Try search all (empty query) — many public clients use this trick.
  try {
    const poolRes = await axios.get(`${BASE}/search.php?s=`, { timeout: 8000 });
    const pool = poolRes.data && poolRes.data.meals ? poolRes.data.meals : [];
    if (pool.length >= count) {
      // shuffle & slice
      const shuffled = pool.sort(() => 0.5 - Math.random());
      return shuffled.slice(0, count).map(m => ({
        idMeal: m.idMeal,
        strMeal: m.strMeal,
        strMealThumb: m.strMealThumb
      }));
    }
  } catch (err) {
    // ignore and fallback
  }

  // fallback: call random.php multiple times (but limit calls to avoid heavy network use)
  const unique = new Map();
  const tries = Math.min(count * 2, 12);
  for (let i = 0; i < tries && unique.size < count; i++) {
    try {
      const r = await axios.get(`${BASE}/random.php`, { timeout: 8000 });
      const m = r.data && r.data.meals ? r.data.meals[0] : null;
      if (m && !unique.has(m.idMeal)) {
        unique.set(m.idMeal, {
          idMeal: m.idMeal,
          strMeal: m.strMeal,
          strMealThumb: m.strMealThumb
        });
      }
    } catch (err) {
      // continue
    }
  }
  return Array.from(unique.values()).slice(0, count);
}
