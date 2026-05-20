/**
 * SOLVEUR GOAL PROGRAMMING — AgroGoal
 * ─────────────────────────────────────
 * Implémentation des 3 variantes :
 *   1. Weighted GP   → minimise somme pondérée des écarts normalisés
 *   2. Lexicographic GP → résout par priorité P1 > P2 > P3 > P4
 *   3. Min-Max GP    → minimise le pire écart normalisé
 *
 * Méthode : recherche exhaustive discrétisée (grid search) sur l'espace
 * des solutions faisables, suffisante pour un problème à 4 variables et
 * des contraintes linéaires simples.
 */

import { ResultatGP, Poids, VariantGP } from "@/types";

// ─── Paramètres du problème ───────────────────────────────────────────
const GOALS = {
  profit:     45_000_000, // Ar
  engrais:    80,         // tonnes
  production: 1_200,      // tonnes
  durabilite: 100,        // ha
};

const COEFFICIENTS = {
  profit:     [180_000, 220_000, 150_000, 120_000],
  engrais:    [0.4,     0.5,     0.2,     0.1    ],
  production: [5,       8,       3,       10     ],
  durabilite: [0,       0,       1,       1      ],
  eau:        [6,       9,       3,       4      ],
  mainOeuvre: [4,       6,       3,       2      ],
};

const SUPERFICIE = 250;
const STEPS = 20; // résolution de la grille (plus élevé = plus précis mais plus lent)

// ─── Évaluation d'une solution candidate ──────────────────────────────
function evaluerSolution(x: number[]): Omit<ResultatGP, "variant" | "Z"> {
  const dot = (coeffs: number[]) => coeffs.reduce((s, c, i) => s + c * x[i], 0);

  const profit     = dot(COEFFICIENTS.profit);
  const engrais    = dot(COEFFICIENTS.engrais);
  const production = dot(COEFFICIENTS.production);
  const durabilite = dot(COEFFICIENTS.durabilite);
  const eau        = dot(COEFFICIENTS.eau);
  const mainOeuvre = dot(COEFFICIENTS.mainOeuvre);

  const d1m = Math.max(0, GOALS.profit     - profit);
  const d1p = Math.max(0, profit     - GOALS.profit);
  const d2m = Math.max(0, GOALS.engrais    - engrais);
  const d2p = Math.max(0, engrais    - GOALS.engrais);
  const d3m = Math.max(0, GOALS.production - production);
  const d3p = Math.max(0, production - GOALS.production);
  const d4m = Math.max(0, GOALS.durabilite - durabilite);
  const d4p = Math.max(0, durabilite - GOALS.durabilite);

  const objectifsAtteints = [d1m === 0, d2p === 0, d3m === 0, d4m === 0];

  const tauxAtteinte = [
    Math.min(100, (profit     / GOALS.profit)     * 100),
    Math.min(100, d2p === 0 ? 100 : Math.max(0, 100 - (d2p / GOALS.engrais) * 100)),
    Math.min(100, (production / GOALS.production) * 100),
    Math.min(100, (durabilite / GOALS.durabilite) * 100),
  ];

  return {
    x, profit, engrais, production, durabilite,
    d1m, d1p, d2m, d2p, d3m, d3p, d4m, d4p,
    eau, mainOeuvre, objectifsAtteints, tauxAtteinte,
  };
}

// ─── Vérification des contraintes rigides ─────────────────────────────
function estFaisable(x: number[]): boolean {
  const [x1, x2, x3, x4] = x;
  if (x1 + x2 + x3 + x4 > SUPERFICIE + 0.01) return false;
  if (x2 < 40 - 0.01)  return false; // riz minimum
  if (x1 > 80 + 0.01)  return false; // maïs maximum
  const eau = 6*x1 + 9*x2 + 3*x3 + 4*x4;
  if (eau > 1800 + 0.01) return false;
  const mo = 4*x1 + 6*x2 + 3*x3 + 2*x4;
  if (mo > 1000 + 0.01) return false;
  return true;
}

// ─── Fonction Z pour chaque variante ──────────────────────────────────
function calculerZ(
  variant: VariantGP,
  d1m: number, d2p: number, d3m: number, d4m: number,
  poids: Poids
): number {
  // Normalisation par les cibles pour rendre les unités comparables
  const nd1 = d1m / GOALS.profit;
  const nd2 = d2p / GOALS.engrais;
  const nd3 = d3m / GOALS.production;
  const nd4 = d4m / GOALS.durabilite;

  switch (variant) {
    case "weighted":
      return poids.w1 * nd1 + poids.w2 * nd2 + poids.w3 * nd3 + poids.w4 * nd4;
    case "lexico":
      return nd1 * 1000000 + nd3 * 10000 + nd2 * 100 + nd4;
    case "minmax":
      return Math.max(nd1, nd2, nd3, nd4);
  }
}

// ─── Solveur principal (grid search sur l'espace faisable) ───────────
export function resoudreGP(variant: VariantGP, poids: Poids): ResultatGP {
  let meilleure: ResultatGP | null = null;
  let meilleureZ = Infinity;
  const step = SUPERFICIE / STEPS;

  for (let a = 0; a <= STEPS; a++) {
    for (let b = 0; b <= STEPS - a; b++) {
      for (let c = 0; c <= STEPS - a - b; c++) {
        const d = STEPS - a - b - c;
        const x = [a * step, b * step, c * step, d * step];
        if (!estFaisable(x)) continue;

        const sol = evaluerSolution(x);
        const Z = calculerZ(variant, sol.d1m, sol.d2p, sol.d3m, sol.d4m, poids);

        if (Z < meilleureZ - 1e-9) {
          meilleureZ = Z;
          meilleure = { ...sol, variant, Z };
        }
      }
    }
  }

  if (!meilleure) {
    const fallback = [0, 40, 0, 0];
    const sol = evaluerSolution(fallback);
    return { ...sol, variant, Z: Infinity };
  }

  return meilleure;
}

// ─── Résoudre les 3 variantes pour la comparaison ────────────────────
export function resoudreToutesVariantes(poids: Poids) {
  return {
    weighted: resoudreGP("weighted", poids),
    lexico:   resoudreGP("lexico",   poids),
    minmax:   resoudreGP("minmax",   poids),
  };
}

// ─── Formater les valeurs pour l'affichage ───────────────────────────
export function formaterProfit(valeur: number): string {
  if (valeur >= 1_000_000) {
    return `${(valeur / 1_000_000).toFixed(2)} M Ar`;
  }
  return `${valeur.toLocaleString("fr-FR")} Ar`;
}

export function formaterEcart(valeur: number, unite: string): string {
  if (valeur === 0) return "✓ Atteint";
  if (unite === "Ar") return `−${formaterProfit(valeur)}`;
  return `${valeur.toFixed(1)} ${unite}`;
}

export function scoreGlobal(resultat: ResultatGP): string {
  const pct = resultat.Z * 100;
  if (pct < 1)  return "Excellent";
  if (pct < 5)  return "Très bon";
  if (pct < 15) return "Bon";
  if (pct < 30) return "Acceptable";
  return "À améliorer";
}

export { GOALS, COEFFICIENTS, SUPERFICIE };
