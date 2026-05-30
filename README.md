#  Mini App Recipes — React Native (Expo)
**Réalisé par : Neyane Mohamed Vall**
Mini-application mobile développée avec **React Native + Expo**, consommant l'API REST publique **[TheMealDB](https://www.themealdb.com)**.

Projet réalisé dans le cadre du cours de React Native 

---

##  Fonctionnalités

- **Plusieurs écrans avec navigation** (React Navigation – Stack)
- **Consommation d'API REST** (TheMealDB)
- **Gestion d'état & interactions** (hooks `useState` / `useEffect`)
- **Interface propre et moderne**

### Écrans

| Écran | Description |
|-------|-------------|
| **Home** | Liste horizontale des catégories + grille des plats de la catégorie sélectionnée |
| **Detail** | Image / vidéo YouTube, ingrédients (avec quantités) et instructions numérotées |
| **Search** | Recherche d'un plat par son nom |

---

##  APIs consommées (TheMealDB)

| # | Fonction | Endpoint |
|---|----------|----------|
| 1 | Lister toutes les catégories | `GET /categories.php` |
| 2 | Filtrer par catégorie | `GET /filter.php?c=Beef` |
| 3 | Rechercher un plat par nom | `GET /search.php?s=Arrabiata` |
| + | Détails complets d'un plat | `GET /lookup.php?i=52772` |

Toute la logique réseau est centralisée dans `src/api/mealApi.js`.

---

##  Lancer le projet

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer Expo
npx expo start
```

Puis scanner le QR code avec l'app **Expo Go** (Android / iOS), ou appuyer sur `a` (Android) / `i` (iOS) / `w` (web).

> Node.js ≥ 18 recommandé.

---

##  Structure du projet

```
miniAppReactNative/
├── App.js                      # Point d'entrée
├── app.json                    # Config Expo
├── package.json
├── babel.config.js
└── src/
    ├── api/
    │   └── mealApi.js          # Appels à TheMealDB + helpers
    ├── navigation/
    │   └── AppNavigator.js     # Stack navigation
    ├── screens/
    │   ├── HomeScreen.js       # Catégories + grille de plats
    │   ├── DetailScreen.js     # Détails d'un plat
    │   └── SearchScreen.js     # Recherche par nom
    ├── components/
    │   ├── CategoryItem.js     # Carte catégorie (liste horizontale)
    │   ├── MealCard.js         # Carte plat (grille)
    │   ├── BackButton.js       # Bouton "Go back"
    │   └── Loader.js           # Indicateur de chargement
    └── theme/
        └── colors.js           # Palette de couleurs centralisée

assets/                          # Icônes de l'app (icon.png, splash.png)
```

---

##  Vidéo de démonstration

sue classrom
---

## 🛠️ Stack technique

- React Native `0.74` (Expo SDK 54)
- React Navigation (Native Stack)
- TheMealDB REST API
- `@expo/vector-icons` (Ionicons)
