import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { chargerPolices, couleurs, polices } from "../charte/theme";

chargerPolices();

const D = "liberation-paris";
const contour = "0 0 2px #000, 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9), 0 6px 24px rgba(0,0,0,0.8)";

const Titre: React.FC<{ grand: string; petit: string; repere?: string; gauche?: number; haut?: number; taille?: number }> = ({
  grand,
  petit,
  repere,
  gauche = 34,
  haut = 22,
  taille = 150,
}) => (
  <div style={{ position: "absolute", left: gauche, top: haut, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
    <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: taille, lineHeight: 1, color: couleurs.or, textShadow: contour, letterSpacing: 2 }}>
      {grand}
    </div>
    <div
      style={{
        marginTop: 10,
        marginLeft: 6,
        padding: "6px 18px",
        backgroundColor: couleurs.rougeFrance,
        fontFamily: polices.etiquette,
        fontWeight: 600,
        fontSize: 52,
        color: "#fff",
        letterSpacing: 3,
        boxShadow: "0 6px 18px rgba(0,0,0,0.7)",
      }}
    >
      {petit}
    </div>
    {repere ? (
      <div style={{ marginTop: 12, marginLeft: 8, fontFamily: polices.etiquette, fontWeight: 600, fontSize: 34, color: "#F1EDE2", letterSpacing: 4, textShadow: contour }}>
        {repere}
      </div>
    ) : null}
  </div>
);

/** Fond Gemini en plein cadre (1344×756 ramené à 1280×720). */
const Fond: React.FC<{ src: string; ombre?: string }> = ({ src, ombre }) => (
  <>
    <Img src={staticFile(`${D}/miniature/${src}`)} style={{ position: "absolute", width: 1280, height: 720, filter: "contrast(1.06) saturate(1.06)" }} />
    {ombre ? <AbsoluteFill style={{ background: ombre }} /> : null}
  </>
);

/** Miniature 1 : Dronne, entré le premier dans Paris. */
export const MiniatureDronne: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Fond src="M1-dronne.jpg" />
    <Titre grand="LIBÉRATEUR" petit="LA NUEVE" repere="24 AOÛT 1944" gauche={30} haut={220} taille={90} />
  </AbsoluteFill>
);

/** Miniature 2 : l'Espagne et la Nueve. */
export const MiniatureNueve: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Fond src="M2bis-nueve.jpg" ombre="linear-gradient(200deg, rgba(20,12,8,0.7) 0%, rgba(20,12,8,0.3) 28%, rgba(0,0,0,0) 45%)" />
    <Titre grand="PARIS LIBÉRÉ" petit="146 ESPAGNOLS" gauche={740} haut={14} taille={96} />
  </AbsoluteFill>
);

/** Miniature 3 : Leclerc face aux Américains. */
export const MiniatureDesobeir: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Fond src="M3-leclerc.jpg" ombre="linear-gradient(200deg, rgba(10,8,6,0.6) 0%, rgba(10,8,6,0.2) 35%, rgba(0,0,0,0) 50%)" />
    <Titre grand="DÉSOBÉIR" petit="AUX AMÉRICAINS" repere="PARIS, AOÛT 1944" gauche={600} taille={122} />
  </AbsoluteFill>
);
