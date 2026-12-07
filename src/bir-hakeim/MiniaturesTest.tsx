import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { chargerPolices, couleurs, polices } from "../charte/theme";

chargerPolices();

type Ligne = { texte: string; taille: number; bandeau?: boolean };

export type MiniatureTexteProps = {
  image: string;
  lignes: Ligne[];
  /** Position du bloc de texte, en pixels sur 1280×720. */
  x: number;
  y: number;
  fond: "clair" | "sombre";
};

/**
 * Miniature (1280×720) : une image Gemini avec, dans sa zone vide, 2 à 4 mots.
 * Les lignes simples sont en Cinzel ; la ligne « bandeau » est en blanc sur le rouge de la charte.
 */
export const MiniatureTexte: React.FC<MiniatureTexteProps> = ({ image, lignes, x, y, fond }) => {
  const sombre = fond === "sombre";
  const couleurTexte = sombre ? couleurs.or : couleurs.cendre;
  const ombreTexte = sombre
    ? "0 0 2px #000, 0 4px 0 #000, 0 6px 20px rgba(0,0,0,0.9)"
    : "0 0 10px rgba(232,220,192,0.9), 0 0 24px rgba(232,220,192,0.7)";
  return (
    <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
      <Img
        src={staticFile(image)}
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.12) contrast(1.06)" }}
      />
      <div style={{ position: "absolute", left: x, top: y, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
        {lignes.map((l, i) =>
          l.bandeau ? (
            <div
              key={i}
              style={{
                marginTop: 6,
                padding: "4px 20px 10px",
                backgroundColor: couleurs.rougeFrance,
                border: "4px solid #1C1A17",
                boxShadow: "0 8px 0 #1C1A17, 0 10px 24px rgba(0,0,0,0.5)",
                fontFamily: polices.titre,
                fontWeight: 700,
                fontSize: l.taille,
                lineHeight: 1.05,
                color: "#fff",
                letterSpacing: 1,
                whiteSpace: "nowrap",
              }}
            >
              {l.texte}
            </div>
          ) : (
            <div
              key={i}
              style={{
                fontFamily: polices.titre,
                fontWeight: 700,
                fontSize: l.taille,
                lineHeight: 0.95,
                color: couleurTexte,
                textShadow: ombreTexte,
                letterSpacing: 1,
                whiteSpace: "nowrap",
              }}
            >
              {l.texte}
            </div>
          ),
        )}
      </div>
    </AbsoluteFill>
  );
};

const dossier = "bir-hakeim/miniatures/";

/** Les 5 miniatures de Bir Hakeim, pour le test A/B. */
export const miniaturesBirHakeim: Record<string, MiniatureTexteProps> = {
  M1: {
    image: dossier + "M1-rempart.jpg",
    fond: "clair",
    x: 50,
    y: 70,
    lignes: [
      { texte: "ILS N'ONT", taille: 118 },
      { texte: "PAS", taille: 118 },
      { texte: "RECULÉ", taille: 124, bandeau: true },
    ],
  },
  M2: {
    image: dossier + "M2-telegramme.jpg",
    fond: "sombre",
    x: 36,
    y: 250,
    lignes: [
      { texte: "LA FRANCE", taille: 86 },
      { texte: "VOUS", taille: 86 },
      { texte: "REGARDE", taille: 90, bandeau: true },
    ],
  },
  M3: {
    image: dossier + "M3-encercles.jpg",
    fond: "clair",
    x: 66,
    y: 150,
    lignes: [
      { texte: "ENCERCLÉS.", taille: 70 },
      { texte: "ILS DISENT", taille: 66, bandeau: true },
      { texte: "NON.", taille: 128, bandeau: true },
    ],
  },
  M4: {
    image: dossier + "M4-regard.jpg",
    fond: "clair",
    x: 56,
    y: 60,
    lignes: [
      { texte: "IL A DIT", taille: 120 },
      { texte: "NON", taille: 170, bandeau: true },
    ],
  },
  M5: {
    image: dossier + "M5-drapeau.jpg",
    fond: "clair",
    x: 36,
    y: 36,
    lignes: [
      { texte: "TOUTE", taille: 80 },
      { texte: "LA FRANCE", taille: 80 },
      { texte: "VOUS REGARDE", taille: 52, bandeau: true },
    ],
  },
};
