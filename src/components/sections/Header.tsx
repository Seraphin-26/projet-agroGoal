"use client";

export default function Header() {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #052e16 0%, #14532d 50%, #15803d 100%)",
        padding: "2.5rem 0 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Motif décoratif */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.04) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.06) 0%, transparent 40%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 2rem", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
          <div
            style={{
              width: 48,
              height: 48,
              background: "rgba(255,255,255,0.12)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            🌾
          </div>
          <div>
            <h1
              className="font-display"
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: "white",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              AgroGoal
            </h1>
            <p style={{ color: "rgba(255,255,255,0.65)", fontSize: 13, marginTop: 2 }}>
              Planification agricole optimale par Goal Programming
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginTop: "1.25rem",
            flexWrap: "wrap",
          }}
        >
          {[
            { emoji: "📍", label: "Fianarantsoa, Madagascar" },
            { emoji: "🌱", label: "250 hectares disponibles" },
            { emoji: "🎯", label: "4 objectifs GP" },
            { emoji: "🔢", label: "3 variantes d'optimisation" },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                color: "rgba(255,255,255,0.75)",
                background: "rgba(255,255,255,0.08)",
                padding: "4px 12px",
                borderRadius: 99,
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
