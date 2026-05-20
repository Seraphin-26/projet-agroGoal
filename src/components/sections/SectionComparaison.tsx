"use client";

import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";
import { ComparaisonResultat } from "@/types";
import { CULTURES } from "@/lib/data";
import { formaterProfit, scoreGlobal } from "@/lib/solver";

Chart.register(...registerables);

interface Props {
  comparaison: ComparaisonResultat | null;
}

const VARIANTS_META = [
  {
    id: "weighted" as const,
    label: "Weighted GP",
    emoji: "⚖️",
    couleur: "#15803d",
    bg: "#f0fdf4",
    border: "#bbf7d0",
    description: "Minimise la somme pondérée des écarts",
  },
  {
    id: "lexico" as const,
    label: "Lexicographic GP",
    emoji: "📋",
    couleur: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
    description: "Résolution par ordre de priorité stricte",
  },
  {
    id: "minmax" as const,
    label: "Min-Max GP",
    emoji: "🎯",
    couleur: "#7c3aed",
    bg: "#faf5ff",
    border: "#e9d5ff",
    description: "Minimise le pire écart — solution équilibrée",
  },
];

export default function SectionComparaison({ comparaison }: Props) {
  const barRef = useRef<HTMLCanvasElement>(null);
  const barInstance = useRef<Chart | null>(null);
  const radarRef = useRef<HTMLCanvasElement>(null);
  const radarInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!comparaison || !barRef.current) return;
    if (barInstance.current) barInstance.current.destroy();

    const results = [comparaison.weighted, comparaison.lexico, comparaison.minmax];

    barInstance.current = new Chart(barRef.current, {
      type: "bar",
      data: {
        labels: CULTURES.map((c) => c.nom),
        datasets: VARIANTS_META.map((v, i) => ({
          label: v.label,
          data: results[i].x.map((val) => +val.toFixed(0)),
          backgroundColor: v.couleur + "cc",
          borderColor: v.couleur,
          borderWidth: 1.5,
          borderRadius: 4,
        })),
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "top",
            labels: { font: { size: 11 }, boxWidth: 12, padding: 16 },
          },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y} ha`,
            },
          },
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            title: { display: true, text: "Hectares", font: { size: 11 } },
            beginAtZero: true,
          },
        },
      },
    });

    return () => barInstance.current?.destroy();
  }, [comparaison]);

  useEffect(() => {
    if (!comparaison || !radarRef.current) return;
    if (radarInstance.current) radarInstance.current.destroy();

    const results = [comparaison.weighted, comparaison.lexico, comparaison.minmax];

    radarInstance.current = new Chart(radarRef.current, {
      type: "radar",
      data: {
        labels: ["Profit", "Engrais", "Production", "Durabilité"],
        datasets: VARIANTS_META.map((v, i) => ({
          label: v.label,
          data: results[i].tauxAtteinte.map((t) => +t.toFixed(1)),
          backgroundColor: v.couleur + "22",
          borderColor: v.couleur,
          pointBackgroundColor: v.couleur,
          pointRadius: 4,
        })),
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
            labels: { font: { size: 11 }, boxWidth: 12, padding: 12 },
          },
        },
      },
    });

    return () => radarInstance.current?.destroy();
  }, [comparaison]);

  if (!comparaison) {
    return (
      <div className="card" style={{ textAlign: "center", padding: "3rem", color: "#9ca3af" }}>
        <div style={{ fontSize: 48, marginBottom: "1rem" }}>📊</div>
        <p style={{ fontSize: 15, fontWeight: 500 }}>Comparaison non disponible</p>
        <p style={{ fontSize: 13, marginTop: 6 }}>
          Lancez la résolution pour comparer automatiquement les 3 variantes.
        </p>
      </div>
    );
  }

  const results = [comparaison.weighted, comparaison.lexico, comparaison.minmax];

  // Trouver la meilleure variante (Z le plus bas)
  const meilleureIdx = results.reduce(
    (best, r, i) => (r.Z < results[best].Z ? i : best),
    0
  );

  return (
    <div className="animate-fade-slide" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      {/* Cards comparaison */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {VARIANTS_META.map((v, i) => {
          const r = results[i];
          const estMeilleure = i === meilleureIdx;
          return (
            <div
              key={v.id}
              style={{
                background: v.bg,
                border: `1.5px solid ${estMeilleure ? v.couleur : v.border}`,
                borderRadius: 12,
                padding: "1rem 1.25rem",
                position: "relative",
              }}
            >
              {estMeilleure && (
                <div
                  style={{
                    position: "absolute",
                    top: -10,
                    right: 12,
                    background: v.couleur,
                    color: "white",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "2px 10px",
                    borderRadius: 99,
                  }}
                >
                  MEILLEUR Z
                </div>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span style={{ fontSize: 20 }}>{v.emoji}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#111827" }}>{v.label}</div>
                  <div style={{ fontSize: 11, color: "#6b7280" }}>{v.description}</div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 10 }}>
                {CULTURES.map((c, ci) => (
                  <div
                    key={c.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 12,
                      padding: "3px 0",
                      borderBottom: "1px solid rgba(0,0,0,0.06)",
                    }}
                  >
                    <span style={{ color: "#374151" }}>
                      {c.emoji} {c.nom}
                    </span>
                    <strong style={{ color: c.couleur }}>{Math.round(r.x[ci])} ha</strong>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.6)",
                  borderRadius: 8,
                  padding: "8px 10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}
                >
                  <span style={{ color: "#6b7280" }}>Profit</span>
                  <strong style={{ color: "#111827" }}>{formaterProfit(r.profit)}</strong>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}
                >
                  <span style={{ color: "#6b7280" }}>Engrais</span>
                  <strong style={{ color: "#111827" }}>{r.engrais.toFixed(1)} t</strong>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}
                >
                  <span style={{ color: "#6b7280" }}>Objectifs atteints</span>
                  <strong style={{ color: v.couleur }}>
                    {r.objectifsAtteints.filter(Boolean).length} / 4
                  </strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 12,
                    borderTop: "1px solid rgba(0,0,0,0.08)",
                    paddingTop: 4,
                    marginTop: 2,
                  }}
                >
                  <span style={{ color: "#6b7280" }}>Score Z</span>
                  <strong style={{ color: v.couleur }}>{scoreGlobal(r)}</strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Graphiques */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div className="card">
          <div className="card-title">Répartition des hectares par variante</div>
          <div style={{ position: "relative", height: 260 }}>
            <canvas ref={barRef} role="img" aria-label="Graphique barres comparatif des variantes" />
          </div>
        </div>
        <div className="card">
          <div className="card-title">Taux d'atteinte des objectifs — Radar comparatif</div>
          <div style={{ position: "relative", height: 260 }}>
            <canvas ref={radarRef} role="img" aria-label="Radar comparatif des 3 variantes GP" />
          </div>
        </div>
      </div>

      {/* Tableau récapitulatif */}
      <div className="card">
        <div className="card-title">Tableau récapitulatif complet</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Indicateur</th>
              <th>⚖️ Weighted GP</th>
              <th>📋 Lexicographic GP</th>
              <th>🎯 Min-Max GP</th>
            </tr>
          </thead>
          <tbody>
            {CULTURES.map((c, i) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 500 }}>
                  {c.emoji} {c.nom}
                </td>
                {results.map((r, ri) => (
                  <td key={ri} style={{ fontFamily: "monospace", color: c.couleur, fontWeight: 500 }}>
                    {Math.round(r.x[i])} ha
                  </td>
                ))}
              </tr>
            ))}
            <tr style={{ background: "#f9fafb" }}>
              <td style={{ fontWeight: 600 }}>Profit total</td>
              {results.map((r, i) => (
                <td key={i} style={{ fontWeight: 600, color: r.d1m === 0 ? "#15803d" : "#b91c1c" }}>
                  {formaterProfit(r.profit)}
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>Engrais</td>
              {results.map((r, i) => (
                <td key={i} style={{ color: r.d2p === 0 ? "#15803d" : "#b91c1c" }}>
                  {r.engrais.toFixed(1)} t
                </td>
              ))}
            </tr>
            <tr style={{ background: "#f9fafb" }}>
              <td style={{ fontWeight: 600 }}>Production</td>
              {results.map((r, i) => (
                <td key={i} style={{ color: r.d3m === 0 ? "#15803d" : "#b91c1c" }}>
                  {Math.round(r.production)} t
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ fontWeight: 600 }}>Durabilité</td>
              {results.map((r, i) => (
                <td key={i} style={{ color: r.d4m === 0 ? "#15803d" : "#b91c1c" }}>
                  {Math.round(r.durabilite)} ha
                </td>
              ))}
            </tr>
            <tr style={{ background: "#f0fdf4" }}>
              <td style={{ fontWeight: 700 }}>Score global Z</td>
              {results.map((r, i) => (
                <td
                  key={i}
                  style={{
                    fontWeight: 700,
                    color: VARIANTS_META[i].couleur,
                  }}
                >
                  {scoreGlobal(r)} ({(r.Z * 100).toFixed(2)}%)
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
