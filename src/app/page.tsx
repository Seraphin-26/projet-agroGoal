"use client";

import { useState, useCallback } from "react";
import { VariantGP, Poids, ResultatGP, ComparaisonResultat } from "@/types";
import { resoudreGP, resoudreToutesVariantes } from "@/lib/solver";
import { POIDS_DEFAUT } from "@/lib/data";

import Header from "@/components/sections/Header";
import SectionDonnees from "@/components/sections/SectionDonnees";
import SectionVariante from "@/components/sections/SectionVariante";
import SectionResultats from "@/components/sections/SectionResultats";
import SectionEcarts from "@/components/sections/SectionEcarts";
import SectionComparaison from "@/components/sections/SectionComparaison";

type OngletId = "donnees" | "variante" | "resultats" | "ecarts" | "comparaison";

const ONGLETS: { id: OngletId; label: string; emoji: string }[] = [
  { id: "donnees",     label: "Données du problème", emoji: "📋" },
  { id: "variante",    label: "Variante GP",          emoji: "⚙️" },
  { id: "resultats",   label: "Résultats",            emoji: "📊" },
  { id: "ecarts",      label: "Écarts",               emoji: "🎯" },
  { id: "comparaison", label: "Comparaison",          emoji: "🔀" },
];

export default function HomePage() {
  const [onglet, setOnglet]               = useState<OngletId>("donnees");
  const [variant, setVariant]             = useState<VariantGP>("weighted");
  const [poids, setPoids]                 = useState<Poids>(POIDS_DEFAUT);
  const [resultat, setResultat]           = useState<ResultatGP | null>(null);
  const [comparaison, setComparaison]     = useState<ComparaisonResultat | null>(null);
  const [enResolution, setEnResolution]   = useState(false);

  const handleResoudre = useCallback(() => {
    setEnResolution(true);

    // setTimeout pour laisser le rendu se mettre à jour avant le calcul
    setTimeout(() => {
      const res = resoudreGP(variant, poids);
      const cmp = resoudreToutesVariantes(poids);
      setResultat(res);
      setComparaison(cmp);
      setEnResolution(false);
      setOnglet("resultats");
    }, 80);
  }, [variant, poids]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      <Header />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem 4rem" }}>

        {/* Navigation */}
        <nav
          style={{
            borderBottom: "1px solid #e5e7eb",
            marginBottom: "1.5rem",
            marginTop: "1.5rem",
            overflowX: "auto",
          }}
        >
          <div style={{ display: "flex", gap: 0 }}>
            {ONGLETS.map((o) => (
              <button
                key={o.id}
                className={`nav-tab ${onglet === o.id ? "active" : ""}`}
                onClick={() => setOnglet(o.id)}
              >
                <span style={{ marginRight: 6 }}>{o.emoji}</span>
                {o.label}
                {(o.id === "resultats" || o.id === "ecarts" || o.id === "comparaison") && resultat && (
                  <span
                    style={{
                      marginLeft: 6,
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#15803d",
                      display: "inline-block",
                      verticalAlign: "middle",
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </nav>

        {/* Contenu */}
        {onglet === "donnees" && <SectionDonnees />}

        {onglet === "variante" && (
          <SectionVariante
            variant={variant}
            poids={poids}
            enResolution={enResolution}
            onVariantChange={setVariant}
            onPoidsChange={setPoids}
            onResoudre={handleResoudre}
          />
        )}

        {onglet === "resultats" && <SectionResultats resultat={resultat} />}

        {onglet === "ecarts" && <SectionEcarts resultat={resultat} />}

        {onglet === "comparaison" && <SectionComparaison comparaison={comparaison} />}

      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #e5e7eb",
          padding: "1.5rem 2rem",
          textAlign: "center",
          fontSize: 12,
          color: "#9ca3af",
          background: "white",
        }}
      >
        <strong style={{ color: "#374151" }}>AgroGoal</strong> — Application de planification
        agricole par Goal Programming · Université de Fianarantsoa, Madagascar ·{" "}
        <span style={{ fontFamily: "monospace" }}>M2 Optimisation multi-objectifs</span>
      </footer>
    </div>
  );
}
