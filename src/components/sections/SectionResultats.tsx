"use client";

import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";
import { ResultatGP } from "@/types";
import { CULTURES } from "@/lib/data";
import { formaterProfit, scoreGlobal } from "@/lib/solver";

Chart.register(...registerables);

interface Props {
  resultat: ResultatGP | null;
}

export default function SectionResultats({ resultat }: Props) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!resultat || !chartRef.current) return;
    if (chartInstance.current) chartInstance.current.destroy();

    chartInstance.current = new Chart(chartRef.current, {
      type: "doughnut",
      data: {
        labels: CULTURES.map((c) => c.nom),
        datasets: [
          {
            data: resultat.x.map((v) => +v.toFixed(1)),
            backgroundColor: CULTURES.map((c) => c.couleur + "cc"),
            borderColor: CULTURES.map((c) => c.couleur),
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ` ${ctx.label} : ${ctx.parsed.toFixed(0)} ha`,
            },
          },
        },
      },
    });

    return () => chartInstance.current?.destroy();
  }, [resultat]);

  if (!resultat) {
    return (
      <div className="card" style={{ textAlign: "center", padding: "3rem", color: "#9ca3af" }}>
        <div style={{ fontSize: 48, marginBottom: "1rem" }}>🌱</div>
        <p style={{ fontSize: 15, fontWeight: 500, marginBottom: 8 }}>Aucune résolution lancée</p>
        <p style={{ fontSize: 13 }}>Allez dans "Variante GP", configurez et cliquez sur "Lancer la résolution".</p>
      </div>
    );
  }

  const noms = CULTURES.map((c) => c.nom);
  const emojis = CULTURES.map((c) => c.emoji);
  const total = resultat.x.reduce((s, v) => s + v, 0);

  const VARIANT_LABELS = { weighted: "Weighted GP", lexico: "Lexicographic GP", minmax: "Min-Max GP" };

  return (
    <div className="animate-fade-slide" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {/* Bandeau résumé */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          background: "#f0fdf4",
          borderRadius: 10,
          border: "1px solid #bbf7d0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>✅</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: "#15803d" }}>
              Résolution optimale — {VARIANT_LABELS[resultat.variant]}
            </div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>
              {resultat.objectifsAtteints.filter(Boolean).length} / 4 objectifs atteints
            </div>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>Score global</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#15803d" }}>
            {scoreGlobal(resultat)}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {/* Répartition en barres */}
        <div className="card">
          <div className="card-title">Répartition optimale des 250 hectares</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {resultat.x.map((v, i) => {
              const pct = (v / 250) * 100;
              return (
                <div key={i}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 13,
                      marginBottom: 5,
                    }}
                  >
                    <span style={{ fontWeight: 500, color: "#111827" }}>
                      {emojis[i]} {noms[i]}
                    </span>
                    <span style={{ color: "#6b7280" }}>
                      <strong style={{ color: "#111827" }}>{Math.round(v)} ha</strong> ({pct.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${pct}%`,
                        background: CULTURES[i].couleur,
                      }}
                    />
                  </div>
                </div>
              );
            })}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                color: "#6b7280",
                paddingTop: 8,
                borderTop: "1px solid #f3f4f6",
              }}
            >
              <span>Total utilisé</span>
              <strong style={{ color: total > 250 ? "#b91c1c" : "#15803d" }}>
                {Math.round(total)} / 250 ha
              </strong>
            </div>
          </div>
        </div>

        {/* Donut chart */}
        <div className="card" style={{ display: "flex", flexDirection: "column" }}>
          <div className="card-title">Distribution visuelle</div>
          <div style={{ position: "relative", height: 200 }}>
            <canvas
              ref={chartRef}
              role="img"
              aria-label="Graphique donut de la répartition des cultures"
            />
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              justifyContent: "center",
              marginTop: 12,
            }}
          >
            {CULTURES.map((c, i) => (
              <div
                key={c.id}
                style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12 }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    background: c.couleur,
                    flexShrink: 0,
                  }}
                />
                <span style={{ color: "#6b7280" }}>
                  {c.nom} {Math.round(resultat.x[i])} ha
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Métriques atteintes */}
      <div className="card">
        <div className="card-title">Valeurs atteintes vs cibles</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {[
            {
              label: "Profit",
              valeur: formaterProfit(resultat.profit),
              cible: "45 M Ar",
              atteint: resultat.d1m === 0,
              couleur: "#15803d",
            },
            {
              label: "Engrais",
              valeur: `${resultat.engrais.toFixed(1)} t`,
              cible: "≤ 80 t",
              atteint: resultat.d2p === 0,
              couleur: "#d97706",
            },
            {
              label: "Production",
              valeur: `${Math.round(resultat.production)} t`,
              cible: "1 200 t",
              atteint: resultat.d3m === 0,
              couleur: "#2563eb",
            },
            {
              label: "Durabilité",
              valeur: `${Math.round(resultat.durabilite)} ha`,
              cible: "100 ha",
              atteint: resultat.d4m === 0,
              couleur: "#7c3aed",
            },
          ].map((m) => (
            <div
              key={m.label}
              className="metric-card"
              style={{ borderTop: `3px solid ${m.atteint ? m.couleur : "#e5e7eb"}` }}
            >
              <div className="metric-label">{m.label}</div>
              <div
                className="metric-value"
                style={{ fontSize: 18, color: m.atteint ? m.couleur : "#111827" }}
              >
                {m.valeur}
              </div>
              <div className="metric-sub">Cible : {m.cible}</div>
              <div style={{ marginTop: 6 }}>
                <span
                  className={`badge ${m.atteint ? "badge-green" : "badge-red"}`}
                  style={{ fontSize: 10 }}
                >
                  {m.atteint ? "✓ Atteint" : "✗ Non atteint"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ressources utilisées */}
      <div className="card">
        <div className="card-title">Utilisation des ressources</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { label: "Eau d'irrigation", val: resultat.eau, max: 1800, unite: "m³" },
            { label: "Main d'œuvre", val: resultat.mainOeuvre, max: 1000, unite: "jours" },
          ].map((r) => {
            const pct = Math.min(100, (r.val / r.max) * 100);
            return (
              <div key={r.label}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    marginBottom: 6,
                  }}
                >
                  <span style={{ color: "#374151" }}>{r.label}</span>
                  <span style={{ color: "#6b7280" }}>
                    {r.val.toFixed(0)} / {r.max} {r.unite} ({pct.toFixed(0)}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${pct}%`,
                      background: pct > 90 ? "#ef4444" : pct > 70 ? "#f59e0b" : "#15803d",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
