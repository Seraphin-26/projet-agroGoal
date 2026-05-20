import { Culture, Objectif, ContrainteRigide } from "@/types";

export const SUPERFICIE_TOTALE = 250; // hectares

export const CULTURES: Culture[] = [
  {
    id: "mais",
    nom: "Maïs",
    emoji: "🌽",
    profit: 180000,
    engrais: 0.4,
    production: 5,
    durabilite: 0,
    couleur: "#16a34a",
  },
  {
    id: "riz",
    nom: "Riz",
    emoji: "🍚",
    profit: 220000,
    engrais: 0.5,
    production: 8,
    durabilite: 0,
    couleur: "#2563eb",
  },
  {
    id: "arachide",
    nom: "Arachide",
    emoji: "🥜",
    profit: 150000,
    engrais: 0.2,
    production: 3,
    durabilite: 1,
    couleur: "#d97706",
  },
  {
    id: "manioc",
    nom: "Manioc",
    emoji: "🍠",
    profit: 120000,
    engrais: 0.1,
    production: 10,
    durabilite: 1,
    couleur: "#9333ea",
  },
];

export const OBJECTIFS: Objectif[] = [
  {
    id: "profit",
    label: "Profit minimum",
    cible: 45000000,
    unite: "Ar",
    direction: "min_dm",
    description: "Atteindre au moins 45 000 000 Ar de revenu agricole",
  },
  {
    id: "engrais",
    label: "Utilisation d'engrais",
    cible: 80,
    unite: "tonnes",
    direction: "min_dp",
    description: "Ne pas dépasser 80 tonnes d'engrais chimique (impact environnemental)",
  },
  {
    id: "production",
    label: "Production alimentaire",
    cible: 1200,
    unite: "tonnes",
    direction: "min_dm",
    description: "Produire au moins 1 200 tonnes pour la sécurité alimentaire locale",
  },
  {
    id: "durabilite",
    label: "Cultures durables",
    cible: 100,
    unite: "ha",
    direction: "min_dm",
    description: "Au moins 100 ha en arachide + manioc (cultures durables, fixation azote)",
  },
];

export const CONTRAINTES_RIGIDES: ContrainteRigide[] = [
  {
    label: "Superficie totale",
    description: "On ne peut pas cultiver plus que la surface disponible",
    formule: "X₁ + X₂ + X₃ + X₄ ≤ 250",
    limite: "≤ 250 ha",
  },
  {
    label: "Riz minimum",
    description: "Le riz est la base alimentaire — minimum obligatoire",
    formule: "X₂ ≥ 40",
    limite: "≥ 40 ha",
  },
  {
    label: "Maïs maximum",
    description: "Risque de marché — ne pas surexposer sur le maïs",
    formule: "X₁ ≤ 80",
    limite: "≤ 80 ha",
  },
  {
    label: "Eau d'irrigation",
    description: "Ressource en eau limitée sur le site",
    formule: "6X₁ + 9X₂ + 3X₃ + 4X₄ ≤ 1 800",
    limite: "≤ 1 800 m³",
  },
  {
    label: "Main d'œuvre",
    description: "Jours de travail disponibles sur la saison",
    formule: "4X₁ + 6X₂ + 3X₃ + 2X₄ ≤ 1 000",
    limite: "≤ 1 000 jours",
  },
];

export const POIDS_DEFAUT = { w1: 4, w2: 3, w3: 2, w4: 1 };
