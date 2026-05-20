"use client";

import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";
import { ResultatGP } from "@/types";
import { formaterProfit, scoreGlobal } from "@/lib/solver";

Chart.register(...registerables);

interface Props {
  resultat: ResultatGP | null;
}

const OBJECTIFS_META = [
  {
    label: "Profit",
    emoji: "💰",
    cible: 45_000_000,
    unite: "Ar",
    direction: "min_dm" as const,
    description: "Atteindre au moins 45 000 000 Ar",
    couleur: "#15803d",
  },
  {
    label: "Engrais",
    emoji: "🌿",
    cible: 80,
    unite: "t",
    direction: "min_dp" as const,
    description: "Ne pas dépasser 80 tonnes",
    couleur: "#d97706",
  },
  {
    label: "Production",
    emoji: "🌾",
    cible: 1200,
    unite: "t",
    direction: "min_dm" as const,
    description: "Produire au moins 1 200 tonnes",
    couleur: "#2563eb",
  },
  {
    label: "Durabilité",
    emoji: "♻️",
    cible: 100,
    unite: "ha",
    direction: "min_dm" as const,
    description: "Au moins 100 ha de cultures durables",
    couleur: "#7c3aed",
  },
];

export default function SectionEcarts({ resultat }: Props) {
  const radarRef = useRef<HTMLCanvasElement>(null);
  const radarInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!resultat || !radarRef.current) return;
    if (radarInstance.current) radarInstance.current.destroy();

    radarInstance.current = new Chart(radarRef.current, {
      type: "radar",
      data: {
        labels: ["Profit", "Engrais", "Production", "Durabilité"],
        datasets: [
          {
            label: "Taux d'atteinte (%)",
            data: resultat.tauxAtteinte.map((v) => +v.toFixed(1)),
            backgroundColor: "rgba(21, 128, 61, 0.15)",
            borderColor: "#15803d",
            pointBackgroundColor: "#15803d",
            pointRadius: 5,
            pointHoverRadius: 7,
          },
          {
            label: "Cible (100%)",
            data: [100, 100, 100, 100],
            backgroundColor: "rgba(0,0,0,0)",
            borderColor: "#e5e7eb",
            borderDash: [4, 4],
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            min: 0,
            max: 100,
            ticks: { stepSize: 25, font: { size: 10 }, color: "#9ca3af" },
            pointLabels: { font: { size: 12 }, color: "#374151" },
            grid: { color: "#f3f4f6" },
          },
        },
        plugins: {
          legend: {
            position: "bottom",
            labels: { font: { size: 11 }, boxWidth: 12, padding: 16 },
          },
        },
      },
    });

    return () => radarInstance.current?.destroy();
  }, [resultat]);

  if (!resultat) {
    return (
      <div className="card" style={{ textAlign: "center", padding: "3rem", color: "#9ca3af" }}>
        <div style={{ fontSize: 48, marginBottom: "1rem" }}>🎯</div>
        <p style={{ fontSize: 15, fontWeight: 500 }}>Aucun résultat disponible</p>
        <p style={{ fontSize: 13, marginTop: 6 }}>
          Lancez la résolution depuis l'onglet "Variante GP".
        </p>
      </div>
    );
  }

  const ecarts = [
    { dm: resultat.d1m, dp: resultat.d1p, atteint: resultat.d1m === 0 },
    { dm: resultat.d2m, dp: resultat.d2p, atteint: resultat.d2p === 0 },
    { dm: resultat.d3m, dp: resultat.d3p, atteint: resultat.d3m === 0 },
    { dm: resultat.d4m, dp: resultat.d4p, atteint: resultat.d4m === 0 },
  ];

  const score = scoreGlobal(resultat);
  const nbAtteints = resultat.objectifsAtteints.filter(Boolean).length;

  return (
    <div className="animate-fade-slide" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      {/* Score global */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 10,
        }}
      >
        <div className="metric-card" style={{ borderTop: "3px solid #15803d", gridColumn: "span 1" }}>
          <div className="metric-label">Score global</div>
          <div className="metric-value" style={{ color: "#15803d" }}>{score}</div>
          <div className="metric-sub">Z = {(resultat.Z * 100).toFixed(2)}%</div>
        </div>
        <div className="metric-card" style={{ borderTop: "3px solid #2563eb" }}>
          <div className="metric-label">Objectifs atteints</div>
          <div className="metric-value">{nbAtteints} / 4</div>
          <div className="metric-sub">
            {nbAtteints === 4 ? "✓ Tous atteints" : `${4 - nbAtteints} objectif(s) manqué(s)`}
          </div>
        </div>
        <div className="metric-card" style={{ borderTop: "3px solid #7c3aed" }}>
          <div className="metric-label">Variante utilisée</div>
          <div className="metric-value" style={{ fontSize: 16 }}>
            {resultat.variant === "weighted" ? "Weighted" : resultat.variant === "lexico" ? "Lexico" : "Min-Max"}
          </div>
          <div className="metric-sub">Goal Programming</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {/* Tableau des écarts */}
        <div className="card">
          <div className="card-title">Analyse détaillée des écarts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {OBJECTIFS_META.map((obj, i) => {
              const e = ecarts[i];
              const ecartNegatif = obj.direction === "min_dm" ? e.dm : 0;
              const ecartPositif = obj.direction === "min_dp" ? e.dp : 0;
              const probleme = obj.direction === "min_dm" ? e.dm > 0 : e.dp > 0;

              let ecartLabel = "✓ Cible atteinte";
              if (ecartNegatif > 0) {
                ecartLabel =
                  obj.unite === "Ar"
                    ? `−${formaterProfit(ecartNegatif)} manquant`
                    : `−${ecartNegatif.toFixed(1)} ${obj.unite} manquant`;
              } else if (ecartPositif > 0) {
                ecartLabel = `+${ecartPositif.toFixed(1)} ${obj.unite} dépassement`;
              }

              return (
                <div
                  key={obj.label}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 8,
                    background: e.atteint ? "#f0fdf4" : "#fef9f9",
                    border: `1px solid ${e.atteint ? "#bbf7d0" : "#fecaca"}`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 6,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 18 }}>{obj.emoji}</span>
                      <span style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>
                        G{i + 1} — {obj.label}
                      </span>
                    </div>
                    <span className={`badge ${e.atteint ? "badge-green" : "badge-red"}`}>
                      {e.atteint ? "✓ Atteint" : "✗ Non atteint"}
                    </span>
                  </div>

                  <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>
                    {obj.description}
                  </div>

                  {/* Taux d'atteinte */}
                  <div style={{ marginBottom: 6 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 11,
                        color: "#9ca3af",
                        marginBottom: 3,
                      }}
                    >
                      <span>Taux d'atteinte</span>
                      <span>{resultat.tauxAtteinte[i].toFixed(1)}%</span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${resultat.tauxAtteinte[i]}%`,
                          background: e.atteint ? obj.couleur : "#f87171",
                        }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      fontFamily: "monospace",
                      fontSize: 12,
                      color: e.atteint ? "#15803d" : "#b91c1c",
                      fontWeight: 500,
                    }}
                  >
                    {ecartLabel}
                  </div>

                  {/* Variables d'écart */}
                  <div
                    style={{
                      display: "flex",
                      gap: 8,
                      marginTop: 6,
                      fontSize: 11,
                      fontFamily: "monospace",
                      color: "#9ca3af",
                    }}
                  >
                    <span>
                      d{i + 1}⁻ ={" "}
                      <strong style={{ color: e.dm > 0 ? "#ef4444" : "#6b7280" }}>
                        {e.dm > 1_000_000 ? (e.dm / 1_000_000).toFixed(2) + "M" : e.dm.toFixed(1)}
                      </strong>
                    </span>
                    <span>|</span>
                    <span>
                      d{i + 1}⁺ ={" "}
                      <strong style={{ color: e.dp > 0 ? "#f59e0b" : "#6b7280" }}>
                        {e.dp > 1_000_000 ? (e.dp / 1_000_000).toFixed(2) + "M" : e.dp.toFixed(1)}
                      </strong>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Radar chart */}
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div className="card-title">Graphique radar — Taux d'atteinte des objectifs</div>
          <div style={{ flex: 1, position: "relative", minHeight: 280 }}>
            <canvas
              ref={radarRef}
              role="img"
              aria-label="Graphique radar des objectifs GP"
            />
          </div>
          <div
            style={{
              marginTop: 12,
              padding: "10px 14px",
              background: "#f8fafc",
              borderRadius: 8,
              fontSize: 12,
              color: "#6b7280",
              lineHeight: 1.6,
            }}
          >
            <strong style={{ color: "#111827" }}>Interprétation :</strong> Plus la surface bleue
            est proche du cercle extérieur (100%), mieux les objectifs sont atteints. Un objectif
            non atteint crée un "creux" dans le radar.
          </div>
        </div>
      </div>

      {/* Explication mathématique de Z */}
      <div className="card">
        <div className="card-title">Calcul détaillé de la fonction objectif Z</div>
        <div
          style={{
            background: "#f8fafc",
            borderRadius: 8,
            padding: "1rem 1.25rem",
            fontFamily: "monospace",
            fontSize: 13,
            lineHeight: 2.2,
            color: "#374151",
          }}
        >
          <div style={{ color: "#9ca3af", marginBottom: 4 }}>
            // Écarts normalisés par leur cible respective :
          </div>
          <div>
            d₁⁻/g₁ = {(resultat.d1m / 45_000_000).toFixed(4)}{" "}
            <span style={{ color: "#9ca3af" }}>(profit)</span>
          </div>
          <div>
            d₂⁺/g₂ = {(resultat.d2p / 80).toFixed(4)}{" "}
            <span style={{ color: "#9ca3af" }}>(engrais)</span>
          </div>
          <div>
            d₃⁻/g₃ = {(resultat.d3m / 1200).toFixed(4)}{" "}
            <span style={{ color: "#9ca3af" }}>(production)</span>
          </div>
          <div>
            d₄⁻/g₄ = {(resultat.d4m / 100).toFixed(4)}{" "}
            <span style={{ color: "#9ca3af" }}>(durabilité)</span>
          </div>
          <div
            style={{
              borderTop: "1px solid #e5e7eb",
              marginTop: 8,
              paddingTop: 8,
              color: "#15803d",
              fontWeight: 700,
            }}
          >
            Z = {(resultat.Z * 100).toFixed(4)}% → {scoreGlobal(resultat)}
          </div>
        </div>
      </div>
    </div>
  );
}
