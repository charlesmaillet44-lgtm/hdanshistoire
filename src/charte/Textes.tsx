import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { borne, couleurs, polices } from "./theme";

const sortieDouce = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * Cartouche lieu et date, toujours en bas à gauche, toujours au même format.
 * Placer dans une <Sequence> : il apparaît au début et disparaît après `duree` secondes.
 */
export const Cartouche: React.FC<{ texte: string; duree?: number }> = ({
  texte,
  duree = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entree = interpolate(frame, [0, 0.6 * fps], [0, 1], {
    ...borne,
    easing: sortieDouce,
  });
  const sortie = interpolate(
    frame,
    [(duree - 0.5) * fps, duree * fps],
    [1, 0],
    borne,
  );
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 150,
          opacity: entree * sortie,
          translate: `${interpolate(entree, [0, 1], [-30, 0])}px 0`,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div style={{ width: 6, height: 46, background: couleurs.braise }} />
        <div
          style={{
            fontFamily: polices.etiquette,
            fontWeight: 600,
            fontSize: 38,
            letterSpacing: 4,
            color: couleurs.parchemin,
            textShadow: `0 2px 14px ${couleurs.cendre}, 0 0 4px ${couleurs.cendre}`,
          }}
        >
          {texte}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Nom et rôle d'un personnage à sa première apparition. */
export const NomPersonnage: React.FC<{
  nom: string;
  role: string;
  cote?: "gauche" | "droite";
}> = ({ nom, role, cote = "gauche" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entree = interpolate(frame, [0, 0.7 * fps], [0, 1], {
    ...borne,
    easing: sortieDouce,
  });
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          [cote === "gauche" ? "left" : "right"]: 110,
          top: 330,
          opacity: entree,
          translate: `0 ${interpolate(entree, [0, 1], [20, 0])}px`,
          textAlign: cote === "gauche" ? "left" : "right",
          textShadow: `0 2px 18px ${couleurs.cendre}`,
        }}
      >
        <div
          style={{
            fontFamily: polices.titre,
            fontWeight: 700,
            fontSize: 68,
            color: couleurs.parchemin,
            letterSpacing: 2,
          }}
        >
          {nom}
        </div>
        <div
          style={{
            height: 3,
            width: interpolate(entree, [0, 1], [0, 260]),
            background: couleurs.braise,
            margin: cote === "gauche" ? "10px 0" : "10px 0 10px auto",
          }}
        />
        <div
          style={{
            fontFamily: polices.etiquette,
            fontWeight: 600,
            fontSize: 32,
            color: couleurs.parchemin,
            opacity: 0.85,
            letterSpacing: 1,
          }}
        >
          {role}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Chiffre clé qui défile en compteur, avec une légende en dessous. */
export const Compteur: React.FC<{
  valeur: number;
  legende: string;
  duree?: number;
  couleur?: string;
}> = ({ valeur, legende, duree = 1.4, couleur = couleurs.parchemin }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const avance = interpolate(frame, [0, duree * fps], [0, 1], {
    ...borne,
    easing: Easing.bezier(0.33, 1, 0.68, 1),
  });
  const n = Math.round(valeur * avance);
  return (
    <div
      style={{
        textAlign: "center",
        opacity: interpolate(frame, [0, 0.3 * fps], [0, 1], borne),
        textShadow: `0 3px 24px ${couleurs.cendre}`,
      }}
    >
      <div
        style={{
          fontFamily: polices.etiquette,
          fontWeight: 600,
          fontSize: 150,
          lineHeight: 1,
          color: couleur,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {n.toLocaleString("fr-FR")}
      </div>
      <div
        style={{
          fontFamily: polices.titre,
          fontWeight: 700,
          fontSize: 36,
          color: couleurs.parchemin,
          letterSpacing: 3,
          marginTop: 8,
        }}
      >
        {legende}
      </div>
    </div>
  );
};

export type Mot = { mot: string; debut: number; fin: number };

/**
 * « La phrase qui a tout changé » : en or, mot par mot, calée sur la voix.
 * `mots` utilise des temps en secondes relatifs au début de la Sequence.
 */
export const PhraseOr: React.FC<{ mots: Mot[]; taille?: number }> = ({
  mots,
  taille = 66,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <div
      style={{
        fontFamily: polices.citation,
        fontStyle: "italic",
        fontWeight: 500,
        fontSize: taille,
        lineHeight: 1.3,
        color: couleurs.or,
        textAlign: "center",
        textShadow: `0 2px 20px ${couleurs.cendre}, 0 0 50px rgba(212,168,75,0.25)`,
      }}
    >
      {mots.map((m, i) => {
        const visible = interpolate(t, [m.debut - 0.05, m.debut + 0.25], [0, 1], {
          ...borne,
          easing: sortieDouce,
        });
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: visible,
              translate: `0 ${interpolate(visible, [0, 1], [14, 0])}px`,
              filter: `blur(${interpolate(visible, [0, 1], [6, 0])}px)`,
              marginRight: "0.28em",
            }}
          >
            {m.mot}
          </span>
        );
      })}
    </div>
  );
};
