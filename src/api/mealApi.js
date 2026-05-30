// src/api/mealApi.js
// Consommation de l'API REST TheMealDB (https://www.themealdb.com)
// Endpoints demandés par le prof :
//   1) Lister toutes les catégories
//   2) Filtrer par catégorie
//   3) Rechercher un plat par nom
// + lookup par id pour récupérer les détails complets (ingrédients / instructions).

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// 1) Liste de toutes les catégories de plats
//    GET /categories.php
export async function getCategories() {
  const response = await fetch(`${BASE_URL}/categories.php`);
  if (!response.ok) throw new Error('Erreur réseau (catégories)');
  const data = await response.json();
  return data.categories || [];
}

// 2) Filtrer les plats par catégorie
//    GET /filter.php?c=Beef
//    -> renvoie seulement { idMeal, strMeal, strMealThumb }
export async function getMealsByCategory(category) {
  const response = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`
  );
  if (!response.ok) throw new Error('Erreur réseau (filtre catégorie)');
  const data = await response.json();
  return data.meals || [];
}

// 3) Rechercher un plat par nom
//    GET /search.php?s=Arrabiata
//    -> renvoie les détails complets des plats trouvés
export async function searchMealsByName(name) {
  const response = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(name)}`
  );
  if (!response.ok) throw new Error('Erreur réseau (recherche)');
  const data = await response.json();
  return data.meals || [];
}

// Détails complets d'un plat à partir de son id
//    GET /lookup.php?i=52772
export async function getMealById(id) {
  const response = await fetch(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`
  );
  if (!response.ok) throw new Error('Erreur réseau (détails)');
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
}

// --- Helpers ---

// L'API renvoie les ingrédients sur des champs séparés :
// strIngredient1..20 et strMeasure1..20. On les regroupe proprement.
export function extractIngredients(meal) {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== '') {
      items.push({
        id: String(i),
        ingredient: ingredient.trim(),
        measure: (measure || '').trim(),
      });
    }
  }
  return items;
}

// Les instructions arrivent en un seul gros texte.
// On le découpe en étapes numérotées (par lignes, sinon par phrases).
export function extractInstructions(meal) {
  const raw = (meal.strInstructions || '').trim();
  if (!raw) return [];

  let steps = raw
    .split(/\r\n|\n/)
    .map((s) => s.replace(/^\s*\d+[\).\-]?\s*/, '').trim())
    .filter((s) => s.length > 0);

  // Si tout est sur une seule ligne, on découpe par phrases.
  if (steps.length <= 1) {
    steps = raw
      .split(/(?<=\.)\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }

  return steps.map((text, index) => ({ id: String(index + 1), text }));
}
