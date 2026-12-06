import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { chargerPolices, couleurs, polices } from "../charte/theme";

chargerPolices();

/** Miniature YouTube (1280×720) : la brigade de Koenig face à Rommel. */
export const Miniature: React.FC<{ grand: string; petit: string }> = ({ grand, petit }) => {
  const contour = "0 0 2px #000, 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9), 0 6px 24px rgba(0,0,0,0.8)";
  return (
    <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
      {/* La brigade, décalée vers la droite */}
      <Img
        src={staticFile("bir-hakeim/scenes/D22-brigade-koenig.jpg")}
        style={{ position: "absolute", height: 820, left: 120, top: -40, filter: "saturate(1.15) contrast(1.08)" }}
      />
      {/* Ombre à gauche, pour Rommel et le texte */}
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(20,12,8,1) 0%, rgba(20,12,8,1) 9%, rgba(40,18,10,0.85) 30%, rgba(0,0,0,0) 55%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%)" }} />
      {/* Rommel, regard tourné vers les Français */}
      <Img
        src={staticFile("bir-hakeim/personnages/rommel/2.png")}
        style={{ position: "absolute", height: 560, left: -40, top: 268, filter: "drop-shadow(0 0 20px rgba(0,0,0,0.8)) sepia(0.15) brightness(0.95)" }}
      />
      {/* Texte */}
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 22,
          fontFamily: polices.titre,
          fontWeight: 700,
          fontSize: grand.length > 9 ? 112 : 150,
          lineHeight: 1,
          color: couleurs.or,
          textShadow: contour,
          letterSpacing: 2,
        }}
      >
        {grand}
      </div>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: grand.length > 9 ? 150 : 190,
          padding: "6px 18px",
          backgroundColor: couleurs.rougeFrance,
          fontFamily: polices.etiquette,
          fontWeight: 600,
          fontSize: petit.length > 16 ? 44 : 56,
          color: "#fff",
          letterSpacing: 3,
          boxShadow: "0 6px 18px rgba(0,0,0,0.7)",
        }}
      >
        {petit}
      </div>
    </AbsoluteFill>
  );
};
