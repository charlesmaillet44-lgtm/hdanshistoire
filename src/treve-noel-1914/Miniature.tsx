import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { chargerPolices, couleurs, polices } from "../charte/theme";

chargerPolices();

/** Miniature YouTube (1280×720) : l'échange du pain et du tabac (D23, M2 ou M3). */
type Cadrage = { src: string; largeur: number; gauche: number; haut: number; tailleTitre: number; hautBandeau: number };
const CADRAGES: Record<string, Cadrage> = {
  // D23 : la scène large, recadrée sur les deux soldats du premier plan.
  D23: { src: "treve-noel-1914/D23-pain-tabac.jpg", largeur: 1747, gauche: -250, haut: -70, tailleTitre: 150, hautBandeau: 36 },
  // M2 : le gros plan ; le bandeau tient entre le casque et le calot, le titre sous les mains.
  M2: { src: "treve-noel-1914/M2-miniature-fraternisation.jpg", largeur: 1380, gauche: -79, haut: -56, tailleTitre: 122, hautBandeau: 14 },
  // M3 : le même gros plan, la nuit de Noël avec les sapins illuminés.
  M3: { src: "treve-noel-1914/M3-miniature-nuit-de-noel.jpg", largeur: 1380, gauche: -79, haut: -56, tailleTitre: 122, hautBandeau: 14 },
};

export const MiniatureTreve: React.FC<{ grand: string; bandeau: string; image?: string }> = ({ grand, bandeau, image = "D23" }) => {
  const c = CADRAGES[image];
  const contour = "0 0 2px #000, 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9), 0 6px 24px rgba(0,0,0,0.8)";
  return (
    <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
      <Img
        src={staticFile(c.src)}
        style={{ position: "absolute", width: c.largeur, left: c.gauche, top: c.haut, filter: "saturate(1.2) contrast(1.1)" }}
      />
      {/* Vignette et bas assombri pour le titre */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(18,12,8,0.95) 0%, rgba(18,12,8,0.75) 22%, rgba(0,0,0,0) 45%)" }} />
      {/* Bandeau rouge, entre les deux têtes */}
      <div
        style={{
          position: "absolute",
          top: c.hautBandeau,
          left: "50%",
          transform: "translateX(-50%) rotate(-3deg)",
          padding: "6px 22px",
          backgroundColor: couleurs.rougeFrance,
          fontFamily: polices.etiquette,
          fontWeight: 700,
          fontSize: image !== "D23" ? (bandeau.length > 10 ? 38 : 50) : bandeau.length > 12 ? 46 : 58,
          color: "#fff",
          letterSpacing: 4,
          whiteSpace: "nowrap",
          border: "3px solid #fff",
          boxShadow: "0 6px 18px rgba(0,0,0,0.7)",
        }}
      >
        {bandeau}
      </div>
      {/* Titre doré en bas */}
      <div
        style={{
          position: "absolute",
          bottom: 18,
          width: "100%",
          textAlign: "center",
          fontFamily: polices.titre,
          fontWeight: 700,
          fontSize: c.tailleTitre,
          lineHeight: 1,
          color: couleurs.or,
          textShadow: contour,
          letterSpacing: 4,
        }}
      >
        {grand}
      </div>
    </AbsoluteFill>
  );
};

/** Miniature M4 : « Le poilu qui avait prédit son propre monument ». Barthas en 1915, la vision du monument de 2015. */
export const MiniatureVision: React.FC<{ bandeau: string }> = ({ bandeau }) => {
  const contour = "0 0 2px #000, 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9), 0 6px 24px rgba(0,0,0,0.8)";
  const date = (texte: string, style: React.CSSProperties) => (
    <div
      style={{
        position: "absolute",
        fontFamily: polices.titre,
        fontWeight: 700,
        fontSize: 120,
        lineHeight: 1,
        color: couleurs.or,
        textShadow: contour,
        letterSpacing: 4,
        ...style,
      }}
    >
      {texte}
    </div>
  );
  return (
    <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
      <Img src={staticFile("treve-noel-1914/M4-miniature-vision.jpg")} style={{ position: "absolute", width: 1280, left: 0, top: 0, filter: "saturate(1.15) contrast(1.08)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.5) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(18,12,8,0.8) 0%, rgba(18,12,8,0.35) 20%, rgba(0,0,0,0) 35%)" }} />
      {date("1915", { left: 640, bottom: 26 })}
      {date("2015", { left: 900, top: 382 })}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 470,
          transform: "rotate(-3deg)",
          padding: "6px 22px",
          backgroundColor: couleurs.rougeFrance,
          fontFamily: polices.etiquette,
          fontWeight: 700,
          fontSize: 44,
          color: "#fff",
          letterSpacing: 4,
          whiteSpace: "nowrap",
          border: "3px solid #fff",
          boxShadow: "0 6px 18px rgba(0,0,0,0.7)",
        }}
      >
        {bandeau}
      </div>
    </AbsoluteFill>
  );
};
