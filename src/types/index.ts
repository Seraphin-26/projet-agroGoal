// ─── Types principaux ───────────────────────────────────────────────

export type VariantGP = "weighted" | "lexico" | "minmax";

export interface Culture {
  id: string;
  nom: string;
  emoji: string;
  profit: number;       // Ar/ha
  engrais: number;      // t/ha
  production: number;   // t/ha
  durabilite: number;   // 0 ou 1
  couleur: string;      // hex pour charts
}

export interface Objectif {
  id: string;
  label: string;
  cible: number;
  unite: string;
  direction: "min_dm" | "min_dp" | "exact";
  description: string;
}

export interface ContrainteRigide {
  label: string;
  description: string;
  formule: string;
  limite: string;
}

export interface Poids {
  w1: number; // profit
  w2: number; // engrais
  w3: number; // production
  w4: number; // durabilite
}

export interface ResultatGP {
  variant: VariantGP;
  x: number[];          // hectares par culture [X1, X2, X3, X4]
  profit: number;       // Ar
  engrais: number;      // tonnes
  production: number;   // tonnes
  durabilite: number;   // ha
  d1m: number;          // écart négatif profit
  d1p: number;          // écart positif profit
  d2m: number;          // écart négatif engrais
  d2p: number;          // écart positif engrais
  d3m: number;          // écart négatif production
  d3p: number;          // écart positif production
  d4m: number;          // écart négatif durabilité
  d4p: number;          // écart positif durabilité
  Z: number;            // valeur de la fonction objectif
  eau: number;          // m³ utilisés
  mainOeuvre: number;   // jours utilisés
  objectifsAtteints: boolean[];
  tauxAtteinte: number[]; // % d'atteinte par objectif
}

export interface ComparaisonResultat {
  weighted: ResultatGP;
  lexico: ResultatGP;
  minmax: ResultatGP;
}
