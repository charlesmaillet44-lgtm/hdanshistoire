import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { chargerPolices, couleurs, polices } from "../charte/theme";

chargerPolices();

/** Miniatures YouTube de Cocherel (1280×720) : image Gemini + titre doré + bandeau rouge. */
export type PropsMiniature = {
  image: string; // dans public/cocherel/miniatures
  grand: string[]; // lignes du gros titre doré
  petit: string; // bandeau rouge
  gauche: number;
  haut: number;
  taille: number;
  bandeau?: { gauche: number; haut: number }; // sinon sous le titre
  ombre?: "gauche" | "droite" | "aucune";
};

const contour = "0 0 2px #000, 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9), 0 6px 24px rgba(0,0,0,0.8)";

export const MiniatureCocherel: React.FC<PropsMiniature> = ({ image, grand, petit, gauche, haut, taille, bandeau, ombre = "aucune" }) => {
  const hauteurTitre = grand.length * taille * 1.0;
  return (
    <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
      <Img
        src={staticFile(`cocherel/miniatures/${image}`)}
        style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(1.12) contrast(1.06)" }}
      />
      {ombre !== "aucune" ? (
        <AbsoluteFill
          style={{
            background: `linear-gradient(${ombre === "gauche" ? 90 : 270}deg, rgba(15,12,10,0.75) 0%, rgba(15,12,10,0.35) 35%, rgba(0,0,0,0) 55%)`,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: gauche,
          top: haut,
          fontFamily: polices.titre,
          fontWeight: 700,
          fontSize: taille,
          lineHeight: 1,
          color: couleurs.or,
          textShadow: contour,
          letterSpacing: 2,
        }}
      >
        {grand.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: bandeau ? bandeau.gauche : gauche + 6,
          top: bandeau ? bandeau.haut : haut + hauteurTitre + 14,
          padding: "6px 18px",
          backgroundColor: couleurs.rougeFrance,
          fontFamily: polices.etiquette,
          fontWeight: 700,
          fontSize: 50,
          color: "#fff",
          letterSpacing: 3,
          boxShadow: "0 6px 18px rgba(0,0,0,0.7)",
          whiteSpace: "nowrap",
        }}
      >
        {petit}
      </div>
    </AbsoluteFill>
  );
};

export const MINIATURES: Record<string, PropsMiniature> = {
  M1: { image: "M1-plus-laid.jpg", grand: ["LE PLUS", "LAID"], petit: "DE FRANCE", gauche: 50, haut: 130, taille: 150, ombre: "gauche" },
  M2: { image: "M2-piege.jpg", grand: ["SON PIÈGE"], petit: "CONTRE LES ANGLAIS", gauche: 40, haut: 40, taille: 120, ombre: "gauche" },
  M1b: { image: "M1b-plus-laid.jpg", grand: ["LE PLUS", "LAID"], petit: "DE FRANCE", gauche: 50, haut: 130, taille: 150, ombre: "gauche" },
  M2b: { image: "M2b-piege.jpg", grand: ["SON PIÈGE"], petit: "CONTRE LES ANGLAIS", gauche: 40, haut: 40, taille: 120, ombre: "gauche" },
  M5: { image: "M5-couronne.jpg", grand: ["LE PLUS", "LAID"], petit: "A SAUVÉ LE ROI", gauche: 770, haut: 40, taille: 104, bandeau: { gauche: 790, haut: 600 } },
};
