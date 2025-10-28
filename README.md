# 🍽️ Recipe Ideas — Take-Home Challenge

A responsive web application that suggests recipes based on the ingredients you have.  
Built using **React + Vite + Tailwind CSS + Axios**, this project consumes **TheMealDB API** to deliver quick recipe ideas for end users.

---

## 🧩 Overview

**User Problem:**  
Busy users (like Taylor from the challenge description) often want quick meal ideas using ingredients already at home.

**Solution:**  
Recipe Ideas lets users:
- 🔍 Search recipes by a main ingredient (e.g., “chicken”, “tomato”, “egg”)
- 🎲 Explore a random selection of recipes when first visiting
- 📖 View full recipe details: category, ingredients + measures, instructions, and links to YouTube / source
- 🚫 See clear feedback when no results or network errors occur

---

## 🛠️ Tech Stack

| Purpose | Technology |
|----------|-------------|
| Framework | React (via Vite) |
| Styling | Tailwind CSS (local build) |
| HTTP Client | Axios |
| API | [TheMealDB](https://www.themealdb.com/api.php) |
| Build Tool | Vite |
| Deployment | (CodeSandbox / Netlify / Vercel — any platform) |

---

## 🧮 Features Implemented

### ✅ Core
- Centered search bar with placeholder: “Enter your main ingredient…”
- Random 9–12 recipes shown before any search
- Fetch recipes by ingredient using `filter.php?i={ingredient}`
- Fetch detailed recipe info using `lookup.php?i={idMeal}`
- Display:  
  - Name, image, category  
  - All ingredients + measure pairs  
  - Cooking instructions  
  - YouTube and source links (if available)

### ✅ UX / UI
- Responsive grid of recipe cards (desktop → mobile)
- Hover animation and modal fade-in for better UX
- Friendly empty / error messages
- Loading indicators
- Minimal, clean Tailwind-based UI

### ✅ Edge-case Handling
- No results → friendly message  
- Network failure → retry suggestion  
- Missing measures → show ingredient only  
- API timeouts handled gracefully

---

## ⚙️ Project Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/recipe-ideas.git
cd recipe-ideas
````

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

Then open the shown local URL (usually [http://localhost:5173](http://localhost:5173)).

---

## 🧱 Folder Structure

```
src/
├─ api/
│  └─ theMealApi.js        # Axios wrappers for API calls
├─ components/
│  ├─ SearchBar.jsx
│  ├─ RecipeGrid.jsx
│  ├─ RecipeCard.jsx
│  └─ RecipeDetailModal.jsx
├─ utils/
│  └─ parseIngredients.js  # Extracts measures + ingredients
├─ App.jsx
├─ main.jsx
└─ index.css               # Tailwind entry file
```

---

## 🔗 API Endpoints Used

| Function             | Endpoint                                                            |
| -------------------- | ------------------------------------------------------------------- |
| Random recipes       | `https://www.themealdb.com/api/json/v1/1/random.php`                |
| Filter by ingredient | `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}` |
| Lookup full recipe   | `https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}`         |
| Search (fallback)    | `https://www.themealdb.com/api/json/v1/1/search.php?s=`             |

---

## 🧠 State Flow

1. On mount → fetch random recipes
2. User enters ingredient → call `filter.php?i=ingredient`
3. Display recipe cards
4. On click → call `lookup.php?i=idMeal`
5. Show modal with detailed info

---

## 🚀 Deployment

You can deploy this easily using:

```bash
npm run build
```

and upload the `dist/` folder to **Netlify**, **Vercel**, or **GitHub Pages**.

---

## 📋 Challenge Alignment

| Requirement           | Implementation                               |
| --------------------- | -------------------------------------------- |
| Problem understanding | Addressed user’s need for quick recipe ideas |
| API integration       | TheMealDB used with Axios                    |
| Functional UI         | Search + Random + Detail Modal implemented   |
| Error handling        | All major edge cases handled                 |
| Responsiveness        | Tailwind grid layout                         |
| Deployment & README   | Ready for submission                         |

---

## 🤝 ChatGPT Assistance

This project was developed with ChatGPT’s help for:

* Planning component structure
* Implementing API integration logic
* Tailwind + Vite configuration guidance
* Writing this README

---

## 🧑‍💻 Author

**Your Name**
*University Collage of Engineering Arni, Tiruvannamalai*
GitHub: [Yuvaraj-A07](https://github.com/Yuvaraj-A07)

---

> 🏁 **Result:** A clean, functional recipe-suggestion web app solving a clear user problem.
