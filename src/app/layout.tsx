import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgroGoal — Planification Agricole par Goal Programming",
  description:
    "Application d'optimisation multi-objectifs pour la planification agricole à Madagascar. Variantes Weighted, Lexicographic et Min-Max GP.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen" style={{ background: "var(--color-bg)" }}>
        {children}
      </body>
    </html>
  );
}
