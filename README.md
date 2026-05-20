# 🌾 AgroGoal — Planification Agricole par Goal Programming

Application web Next.js de planification agricole optimale utilisant la méthode du **Goal Programming** (Programmation par Objectifs).

**Projet M2 — Optimisation multi-objectifs**  
Université de Fianarantsoa, Madagascar

---

## 🚀 Installation et démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Démarrer en développement
npm run dev

# 3. Ouvrir dans le navigateur
http://localhost:3000
```

---

## 📋 Description du problème

Un exploitant agricole dispose de **250 hectares** à Fianarantsoa et souhaite optimiser la répartition entre 4 cultures :

| Culture | Variable | Profit (Ar/ha) |
|---------|----------|---------------|
| 🌽 Maïs | X₁ | 180 000 |
| 🍚 Riz | X₂ | 220 000 |
| 🥜 Arachide | X₃ | 150 000 |
| 🍠 Manioc | X₄ | 120 000 |

### Objectifs (cibles GP)

| # | Objectif | Cible | Direction |
|---|----------|-------|-----------|
| G1 | Profit | ≥ 45 000 000 Ar | Minimiser d₁⁻ |
| G2 | Engrais | ≤ 80 tonnes | Minimiser d₂⁺ |
| G3 | Production alimentaire | ≥ 1 200 tonnes | Minimiser d₃⁻ |
| G4 | Cultures durables | ≥ 100 ha | Minimiser d₄⁻ |

### Contraintes rigides

- Superficie totale : X₁ + X₂ + X₃ + X₄ ≤ 250 ha
- Riz minimum : X₂ ≥ 40 ha
- Maïs maximum : X₁ ≤ 80 ha
- Eau : 6X₁ + 9X₂ + 3X₃ + 4X₄ ≤ 1 800 m³
- Main d'œuvre : 4X₁ + 6X₂ + 3X₃ + 2X₄ ≤ 1 000 jours

---

## 🧮 Méthode — Goal Programming

### Formulation mathématique

```
min Z = w₁·d₁⁻ + w₂·d₂⁺ + w₃·d₃⁻ + w₄·d₄⁻

Contraintes de goals :
  180000X₁ + 220000X₂ + 150000X₃ + 120000X₄ + d₁⁻ − d₁⁺ = 45 000 000
  0.4X₁ + 0.5X₂ + 0.2X₃ + 0.1X₄ + d₂⁻ − d₂⁺ = 80
  5X₁ + 8X₂ + 3X₃ + 10X₄ + d₃⁻ − d₃⁺ = 1 200
  X₃ + X₄ + d₄⁻ − d₄⁺ = 100

Contraintes rigides + toutes variables ≥ 0
```

### 3 variantes implémentées

| Variante | Fonction objectif | Principe |
|----------|------------------|---------|
| **Weighted GP** | Z = Σ wₖ·dₖ (normalisés) | Poids par importance |
| **Lexicographic GP** | P1 >> P2 >> P3 >> P4 | Priorités strictes |
| **Min-Max GP** | Z = max(dₖ/gₖ) | Minimise le pire écart |

---

## 🗂️ Structure du projet

```
agrogoal/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Page principale (orchestration)
│   │   ├── layout.tsx        # Layout racine
│   │   └── globals.css       # Design system
│   ├── components/
│   │   └── sections/
│   │       ├── Header.tsx         # En-tête de l'application
│   │       ├── SectionDonnees.tsx # Onglet données du problème
│   │       ├── SectionVariante.tsx# Onglet choix variante + config
│   │       ├── SectionResultats.tsx # Onglet résultats
│   │       ├── SectionEcarts.tsx  # Onglet analyse des écarts
│   │       └── SectionComparaison.tsx # Onglet comparaison 3 variantes
│   ├── lib/
│   │   ├── solver.ts         # Algorithme GP (solveur)
│   │   └── data.ts           # Données du problème
│   └── types/
│       └── index.ts          # Types TypeScript
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 🎯 Fonctionnalités

1. **📋 Données** — Visualisation complète du problème (cultures, coefficients, objectifs, contraintes, formulation mathématique)
2. **⚙️ Variante GP** — Sélection et configuration de la variante (poids ajustables pour Weighted GP)
3. **📊 Résultats** — Répartition optimale des hectares, graphique donut, métriques atteintes
4. **🎯 Écarts** — Analyse détaillée des variables d'écart d⁻ et d⁺, graphique radar
5. **🔀 Comparaison** — Comparaison automatique des 3 variantes côte à côte

---

## 🛠️ Stack technique

- **Next.js 14** — App Router
- **TypeScript** — Typage strict
- **Tailwind CSS** — Styling utilitaire
- **Chart.js + react-chartjs-2** — Visualisations (donut, radar, barres)

---

## 👨‍💻 Auteur

Projet académique M2 — Goal Programming  
Université de Fianarantsoa, Madagascar
