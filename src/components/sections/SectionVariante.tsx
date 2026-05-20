"use client";

import { VariantGP, Poids } from "@/types";

interface Props {
  variant: VariantGP;
  poids: Poids;
  enResolution: boolean;
  onVariantChange: (v: VariantGP) => void;
  onPoidsChange: (p: Poids) => void;
  onResoudre: () => void;
}

const VARIANTES = [
  {
    id: "weighted" as VariantGP,
    titre: "Weighted GP",
    emoji: "⚖️",
    description:
      "Chaque objectif reçoit un poids selon son importance. On minimise la somme pondérée des écarts normalisés.",
    formule: "min Z = w₁·d₁⁻ + w₂·d₂⁺ + w₃·d₃⁻ + w₄·d₄⁻",
    avantages: ["Simple à comprendre", "Facile à paramétrer", "Résultat intuitif"],
    limites: ["Unités hétérogènes → normalisation requise"],
    couleur: "#15803d",
  },
  {
    id: "lexico" as VariantGP,
    titre: "Lexicographic GP",
    emoji: "📋",
    description:
      "Les objectifs sont résolus par ordre de priorité absolue. P1 d'abord, puis P2 sans dégrader P1, etc.",
    formule: "min P1, puis min P2 | P1 fixé, puis min P3 | P2 fixé...",
    avantages: ["Reflète les vraies priorités", "Pas de problème d'unités", "Rigoureux"],
    limites: ["Plus complexe", "L'ordre doit être bien défini"],
    couleur: "#1d4ed8",
  },
  {
    id: "minmax" as VariantGP,
    titre: "Min-Max GP",
    emoji: "🎯",
    description:
      "Minimise le pire écart normalisé parmi tous les objectifs. Solution la plus équilibrée — personne n'est sacrifié.",
    formule: "min Z = max(d₁⁻/g₁, d₂⁺/g₂, d₃⁻/g₃, d₄⁻/g₄)",
    avantages: ["Solution équilibrée", "Équitable entre objectifs"],
    limites: ["Peut sacrifier légèrement tous les objectifs"],
    couleur: "#7c3aed",
  },
];

const PRIORITES_LEXICO = [
  { p: "P1", label: "Profit ≥ 45 000 000 Ar", raison: "Survie économique de l'exploitant" },
  { p: "P2", label: "Production alimentaire ≥ 1 200 t", raison: "Sécurité alimentaire locale" },
  { p: "P3", label: "Engrais ≤ 80 t", raison: "Respect de l'environnement" },
  { p: "P4", label: "Durabilité ≥ 100 ha", raison: "Agriculture durable à long terme" },
];

export default function SectionVariante({
  variant, poids, enResolution,
  onVariantChange, onPoidsChange, onResoudre,
}: Props) {
  const varianteSelectionnee = VARIANTES.find((v) => v.id === variant)!;

  return (
    <div className="animate-fade-slide" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      {/* Choix de variante */}
      <div className="card">
        <div className="card-title">Choisir la variante Goal Programming</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {VARIANTES.map((v) => (
            <button
              key={v.id}
              onClick={() => onVariantChange(v.id)}
              style={{
                textAlign: "left",
                padding: "1rem",
                borderRadius: 10,
                border: variant === v.id ? `2px solid ${v.couleur}` : "1.5px solid #e5e7eb",
                background: variant === v.id ? `${v.couleur}0d` : "white",
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 6 }}>{v.emoji}</div>
              <div style={{ fontWeight: 600, fontSize: 14, color: "#111827", marginBottom: 4 }}>
                {v.titre}
              </div>
              <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>
                {v.description}
              </div>
              {variant === v.id && (
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 11,
                    fontFamily: "monospace",
                    color: v.couleur,
                    background: `${v.couleur}15`,
                    padding: "4px 8px",
                    borderRadius: 4,
                  }}
                >
                  {v.formule}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Configuration de la variante sélectionnée */}
      {variant === "weighted" && (
        <div className="card animate-fade-in">
          <div className="card-title">Configuration des poids — Weighted GP</div>
          <p style={{ fontSize: 13, color: "#6b7280", marginBottom: "1.25rem" }}>
            Ajustez l'importance relative de chaque objectif. Un poids plus élevé signifie que l'écart
            correspondant pénalise davantage la fonction objectif.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { key: "w1" as keyof Poids, label: "G1 — Profit (d₁⁻)", couleur: "#15803d", desc: "Importance du profit" },
              { key: "w2" as keyof Poids, label: "G2 — Engrais (d₂⁺)", couleur: "#d97706", desc: "Importance de l'environnement" },
              { key: "w3" as keyof Poids, label: "G3 — Production (d₃⁻)", couleur: "#2563eb", desc: "Importance alimentaire" },
              { key: "w4" as keyof Poids, label: "G4 — Durabilité (d₄⁻)", couleur: "#7c3aed", desc: "Importance du long terme" },
            ].map((item) => (
              <div key={item.key}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{item.label}</span>
                    <span style={{ fontSize: 12, color: "#9ca3af", marginLeft: 8 }}>{item.desc}</span>
                  </div>
                  <span
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      color: item.couleur,
                      minWidth: 24,
                      textAlign: "right",
                    }}
                  >
                    {poids[item.key]}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={poids[item.key]}
                  onChange={(e) => onPoidsChange({ ...poids, [item.key]: +e.target.value })}
                  style={{ width: "100%", accentColor: item.couleur }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#d1d5db", marginTop: 2 }}>
                  {[1,2,3,4,5].map(n => <span key={n}>{n}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: "1.25rem",
              padding: "10px 14px",
              background: "#f0fdf4",
              borderRadius: 8,
              fontSize: 13,
              color: "#15803d",
              fontFamily: "monospace",
            }}
          >
            Z = {poids.w1}·d₁⁻ + {poids.w2}·d₂⁺ + {poids.w3}·d₃⁻ + {poids.w4}·d₄⁻&nbsp;
            <span style={{ color: "#9ca3af", fontSize: 11 }}>(écarts normalisés)</span>
          </div>
        </div>
      )}

      {variant === "lexico" && (
        <div className="card animate-fade-in">
          <div className="card-title">Ordre de priorité — Lexicographic GP</div>
          <p style={{ fontSize: 13, color: "#6b7280", marginBottom: "1.25rem" }}>
            L'algorithme résout d'abord P1, puis optimise P2 sans dégrader P1, et ainsi de suite.
            L'ordre reflète les vraies priorités de l'exploitant.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {PRIORITES_LEXICO.map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 14px",
                  background: i === 0 ? "#f0fdf4" : "#f8fafc",
                  borderRadius: 8,
                  border: i === 0 ? "1px solid #bbf7d0" : "1px solid transparent",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: i === 0 ? "#15803d" : "#e5e7eb",
                    color: i === 0 ? "white" : "#6b7280",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {p.p}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "#111827" }}>{p.label}</div>
                  <div style={{ fontSize: 11, color: "#9ca3af" }}>{p.raison}</div>
                </div>
                {i < 3 && (
                  <div style={{ fontSize: 18, color: "#d1d5db" }}>↓</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {variant === "minmax" && (
        <div className="card animate-fade-in">
          <div className="card-title">Configuration — Min-Max GP</div>
          <p style={{ fontSize: 13, color: "#6b7280", marginBottom: "1rem", lineHeight: 1.6 }}>
            La variante Min-Max cherche à minimiser le pire écart normalisé parmi tous les objectifs.
            Elle garantit une solution équilibrée où aucun objectif n'est complètement sacrifié.
          </p>
          <div
            style={{
              background: "#faf5ff",
              border: "1px solid #e9d5ff",
              borderRadius: 8,
              padding: "1rem 1.25rem",
              fontFamily: "monospace",
              fontSize: 13,
              color: "#7c3aed",
              marginBottom: "1rem",
            }}
          >
            min Z = max(d₁⁻/45M, d₂⁺/80, d₃⁻/1200, d₄⁻/100)
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              { label: "Équilibre garanti", desc: "Aucun objectif n'est totalement négligé" },
              { label: "Équité entre objectifs", desc: "Tous les objectifs ont le même poids implicite" },
              { label: "Solution Pareto-optimale", desc: "Impossible d'améliorer un objectif sans en dégrader un autre" },
              { label: "Normalisation automatique", desc: "Les écarts sont rapportés à leur cible respective" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  padding: "10px 12px",
                  background: "#faf5ff",
                  borderRadius: 8,
                  borderLeft: "3px solid #7c3aed",
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 600, color: "#111827", marginBottom: 2 }}>
                  ✓ {item.label}
                </div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Avantages / Limites */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <div className="card">
          <div className="card-title" style={{ color: "#15803d" }}>✓ Avantages</div>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
            {varianteSelectionnee.avantages.map((a) => (
              <li key={a} style={{ fontSize: 13, color: "#374151", display: "flex", gap: 8 }}>
                <span style={{ color: "#15803d", flexShrink: 0 }}>→</span> {a}
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <div className="card-title" style={{ color: "#d97706" }}>⚠ Points d'attention</div>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 6 }}>
            {varianteSelectionnee.limites.map((l) => (
              <li key={l} style={{ fontSize: 13, color: "#374151", display: "flex", gap: 8 }}>
                <span style={{ color: "#d97706", flexShrink: 0 }}>→</span> {l}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bouton résoudre */}
      <button
        className="btn-primary"
        onClick={onResoudre}
        disabled={enResolution}
        style={{ alignSelf: "flex-start", padding: "14px 32px", fontSize: 15 }}
      >
        {enResolution ? (
          <>⏳ Calcul en cours...</>
        ) : (
          <>▶ Lancer la résolution — {varianteSelectionnee.titre}</>
        )}
      </button>
    </div>
  );
}
