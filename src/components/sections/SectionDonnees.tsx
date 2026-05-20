"use client";

import { CULTURES, OBJECTIFS, CONTRAINTES_RIGIDES } from "@/lib/data";

export default function SectionDonnees() {
  return (
    <div className="animate-fade-slide" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      {/* Cultures */}
      <div className="card">
        <div className="card-title">Cultures disponibles — Variables de décision</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {CULTURES.map((c, i) => (
            <div
              key={c.id}
              className="metric-card animate-fade-slide"
              style={{
                animationDelay: `${i * 80}ms`,
                borderLeft: `3px solid ${c.couleur}`,
                opacity: 0,
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 6 }}>{c.emoji}</div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#111827", marginBottom: 4 }}>
                X{i + 1} — {c.nom}
              </div>
              <div style={{ fontSize: 12, color: "#6b7280", display: "flex", flexDirection: "column", gap: 2 }}>
                <span>💰 {c.profit.toLocaleString("fr-FR")} Ar/ha</span>
                <span>🌿 {c.engrais} t engrais/ha</span>
                <span>🌾 {c.production} t prod/ha</span>
                <span>♻️ {c.durabilite === 1 ? "Culture durable" : "Standard"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Coefficients */}
      <div className="card">
        <div className="card-title">Tableau des coefficients par hectare</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Indicateur</th>
              <th>🌽 Maïs (X₁)</th>
              <th>🍚 Riz (X₂)</th>
              <th>🥜 Arachide (X₃)</th>
              <th>🍠 Manioc (X₄)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ fontWeight: 500 }}>Profit (Ar/ha)</td>
              {CULTURES.map((c) => (
                <td key={c.id} style={{ fontFamily: "var(--font-mono, monospace)", color: "#15803d", fontWeight: 500 }}>
                  {c.profit.toLocaleString("fr-FR")}
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ fontWeight: 500 }}>Engrais (t/ha)</td>
              {CULTURES.map((c) => (
                <td key={c.id} style={{ fontFamily: "var(--font-mono, monospace)" }}>
                  {c.engrais}
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ fontWeight: 500 }}>Production (t/ha)</td>
              {CULTURES.map((c) => (
                <td key={c.id} style={{ fontFamily: "var(--font-mono, monospace)" }}>
                  {c.production}
                </td>
              ))}
            </tr>
            <tr>
              <td style={{ fontWeight: 500 }}>Durabilité</td>
              {CULTURES.map((c) => (
                <td key={c.id}>
                  {c.durabilite === 1 ? (
                    <span className="badge badge-green">✓ Durable</span>
                  ) : (
                    <span className="badge badge-amber">Standard</span>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        {/* Objectifs GP */}
        <div className="card">
          <div className="card-title">Objectifs GP — Cibles à atteindre</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {OBJECTIFS.map((obj, i) => (
              <div
                key={obj.id}
                style={{
                  padding: "10px 12px",
                  background: "#f8fafc",
                  borderRadius: 8,
                  borderLeft: "3px solid",
                  borderLeftColor:
                    obj.direction === "min_dp" ? "#d97706" : "#15803d",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>
                    G{i + 1} — {obj.label}
                  </span>
                  <span
                    className={`badge ${obj.direction === "min_dp" ? "badge-amber" : "badge-green"}`}
                  >
                    {obj.direction === "min_dp" ? "min d⁺" : "min d⁻"}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>
                  {obj.description}
                </div>
                <div style={{ fontFamily: "monospace", fontSize: 13, color: "#15803d", fontWeight: 600 }}>
                  Cible : {obj.cible.toLocaleString("fr-FR")} {obj.unite}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contraintes rigides */}
        <div className="card">
          <div className="card-title">Contraintes rigides — Limites absolues</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {CONTRAINTES_RIGIDES.map((c, i) => (
              <div
                key={i}
                style={{
                  padding: "10px 12px",
                  background: "#f8fafc",
                  borderRadius: 8,
                  borderLeft: "3px solid #e5e7eb",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 3 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>{c.label}</span>
                  <span className="badge badge-blue">{c.limite}</span>
                </div>
                <div style={{ fontFamily: "monospace", fontSize: 12, color: "#6b7280", marginBottom: 2 }}>
                  {c.formule}
                </div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{c.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Formulation mathématique */}
      <div className="card">
        <div className="card-title">Formulation mathématique complète</div>
        <div style={{ background: "#f8fafc", borderRadius: 8, padding: "1rem 1.25rem", fontFamily: "monospace", fontSize: 12, lineHeight: 2, color: "#374151" }}>
          <div style={{ fontWeight: 700, color: "#15803d", marginBottom: 8 }}>
            min Z = w₁·d₁⁻ + w₂·d₂⁺ + w₃·d₃⁻ + w₄·d₄⁻
          </div>
          <div style={{ color: "#6b7280", marginBottom: 8 }}>Sous contraintes de goals :</div>
          <div>180000·X₁ + 220000·X₂ + 150000·X₃ + 120000·X₄ + d₁⁻ − d₁⁺ = 45 000 000</div>
          <div>0.4·X₁ + 0.5·X₂ + 0.2·X₃ + 0.1·X₄ + d₂⁻ − d₂⁺ = 80</div>
          <div>5·X₁ + 8·X₂ + 3·X₃ + 10·X₄ + d₃⁻ − d₃⁺ = 1 200</div>
          <div>X₃ + X₄ + d₄⁻ − d₄⁺ = 100</div>
          <div style={{ color: "#6b7280", marginTop: 8 }}>Contraintes rigides :</div>
          <div>X₁ + X₂ + X₃ + X₄ ≤ 250 &nbsp;|&nbsp; X₂ ≥ 40 &nbsp;|&nbsp; X₁ ≤ 80</div>
          <div>6X₁ + 9X₂ + 3X₃ + 4X₄ ≤ 1800 &nbsp;|&nbsp; 4X₁ + 6X₂ + 3X₃ + 2X₄ ≤ 1000</div>
          <div>X₁, X₂, X₃, X₄, d₁⁻, d₁⁺, d₂⁻, d₂⁺, d₃⁻, d₃⁺, d₄⁻, d₄⁺ ≥ 0</div>
        </div>
      </div>
    </div>
  );
}
