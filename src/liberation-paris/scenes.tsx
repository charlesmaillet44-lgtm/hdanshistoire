import React from "react";
import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { type Cadre, PlanImage } from "../charte/Plans";
import { borne, couleurs, polices } from "../charte/theme";

const MANUSCRITE = "Caveat";
loadFont({ family: MANUSCRITE, url: staticFile("fonts/caveat-latin-500-normal.woff2"), weight: "500" });

type Point = [number, number];

/**
 * Matrice CSS affine qui envoie le rectangle (0,0)-(w,h) sur le parallélogramme
 * défini par trois coins (haut-gauche, haut-droite, bas-gauche), en pixels 1920 × 1080.
 */
export const versParallelogramme = (w: number, h: number, q: Point[]): string => {
  const [[x0, y0], [x1, y1], [x3, y3]] = q;
  return `matrix(${(x1 - x0) / w},${(y1 - y0) / w},${(x3 - x0) / h},${(y3 - y0) / h},${x0},${y0})`;
};

/** Passe des pixels d'une image Gemini (1344 × 756) aux pixels de la vidéo. */
export const enVideo = (p: Point): Point => [(p[0] * 1920) / 1344, (p[1] * 1920) / 1344];

// Coins du papier de D4 (haut-gauche, haut-droite, bas-gauche), en pixels de l'image d'origine.
const PAPIER: Point[] = [[510, 110], [912, 160], [448, 452]];

/**
 * D4 : les mains déplient le papier, et le message de Leclerc s'écrit au crayon,
 * mot par mot, au rythme de la voix. `mots` : temps relatifs au début du plan.
 */
export const SceneMessage: React.FC<{
  duree: number;
  mots: { texte: string; debut: number; ligne: number }[];
  /** Cadrages de la caméra (par défaut : ceux de la vidéo). */
  de?: Cadre;
  a?: Cadre;
}> = ({ duree, mots, de = { zoom: 1.04, x: 0.5, y: 0.42 }, a = { zoom: 1.3, x: 0.5, y: 0.38 } }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const L = 1000;
  const H = 800;
  const lignes = [0, 1, 2].map((n) => mots.filter((m) => m.ligne === n));
  return (
    <PlanImage
      src="liberation-paris/scenes/D4-papier.jpg"
      duree={duree}
      de={de}
      a={a}
    >
      <AbsoluteFill>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: L,
            height: H,
            transformOrigin: "0 0",
            transform: versParallelogramme(L, H, PAPIER.map(enVideo)),
            mixBlendMode: "multiply",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 40,
            paddingBottom: 40,
          }}
        >
          {lignes.map((ligne, n) =>
            ligne.length ? (
              <div
                key={n}
                style={{
                  fontFamily: MANUSCRITE,
                  fontSize: n === 2 ? 84 : 120,
                  color: "#2E2A26",
                  opacity: 0.88,
                  alignSelf: n === 2 ? "flex-end" : "center",
                  marginRight: n === 2 ? 170 : 0,
                  whiteSpace: "nowrap",
                }}
              >
                {ligne.map((m, i) => (
                  <span key={i} style={{ opacity: interpolate(t, [m.debut, m.debut + 0.35], [0, 1], borne) }}>
                    {m.texte}{" "}
                  </span>
                ))}
              </div>
            ) : null,
          )}
        </div>
      </AbsoluteFill>
    </PlanImage>
  );
};

/** Carton de titre (générique de début). */
export const Generique: React.FC<{ duree: number; titre: string; sousTitre: string }> = ({ duree, titre, sousTitre }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entree = interpolate(t, [0.2, 1.2], [0, 1], { ...borne, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const sortie = interpolate(t, [duree - 0.6, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre, justifyContent: "center", alignItems: "center" }}>
      <div style={{ opacity: entree * sortie, textAlign: "center", scale: String(0.96 + 0.04 * entree) }}>
        <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: couleurs.braise }}>
          HDANSHISTOIRE
        </div>
        <div style={{ height: 3, width: 120 + 240 * entree, background: couleurs.braise, margin: "26px auto" }} />
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 110, letterSpacing: 8, color: couleurs.parchemin }}>
          {titre}
        </div>
        <div style={{ fontFamily: polices.citation, fontStyle: "italic", fontWeight: 500, fontSize: 44, color: couleurs.or, marginTop: 10 }}>
          {sousTitre}
        </div>
      </div>
    </AbsoluteFill>
  );
};
