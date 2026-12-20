import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PlanImage } from "../charte/Plans";
import { PhraseOr, type Mot } from "../charte/Textes";
import { borne, couleurs, polices } from "../charte/theme";

const D = "treve-noel-1914";
const sortieDouce = Easing.bezier(0.16, 1, 0.3, 1);

/** Carton de titre (générique de début). */
export const Generique: React.FC<{ duree: number }> = ({ duree }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entree = interpolate(t, [0.2, 1.2], [0, 1], { ...borne, easing: sortieDouce });
  const sortie = interpolate(t, [duree - 0.6, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre, justifyContent: "center", alignItems: "center" }}>
      <PlanImage src={`${D}/D31-derniere-bougie.jpg`} duree={duree} de={{ zoom: 1.15 }} a={{ zoom: 1.22 }} assombrir={0.78} flou={8} />
      <div style={{ position: "absolute", opacity: entree * sortie, textAlign: "center", scale: String(0.96 + 0.04 * entree) }}>
        <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: couleurs.braise }}>HDANSHISTOIRE</div>
        <div style={{ height: 3, width: 120 + 240 * entree, background: couleurs.braise, margin: "26px auto" }} />
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 110, letterSpacing: 8, color: couleurs.parchemin }}>LA TRÊVE DE NOËL</div>
        <div style={{ fontFamily: polices.citation, fontStyle: "italic", fontWeight: 500, fontSize: 44, color: couleurs.or, marginTop: 10 }}>
          Décembre 1914 – décembre 1915
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Écran de fin : deux emplacements pour les vignettes YouTube et l'appel à s'abonner. */
export const EcranFin: React.FC<{ duree: number }> = ({ duree }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const o = interpolate(t, [0, 0.8], [0, 1], borne) * interpolate(t, [duree - 1, duree], [1, 0], borne);
  const cadre: React.CSSProperties = {
    position: "absolute",
    top: 380,
    width: 640,
    height: 360,
    border: `3px solid ${couleurs.braise}`,
    background: "rgba(232,220,192,0.05)",
  };
  return (
    <AbsoluteFill style={{ background: couleurs.cendre, opacity: o }}>
      <PlanImage src={`${D}/D31-derniere-bougie.jpg`} duree={duree} de={{ zoom: 1.2 }} a={{ zoom: 1.3 }} assombrir={0.8} flou={10} />
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center", fontFamily: polices.titre, fontWeight: 700, fontSize: 64, letterSpacing: 6, color: couleurs.parchemin }}>
        D'AUTRES HÉROS OUBLIÉS
      </div>
      <div style={{ ...cadre, left: 240 }} />
      <div style={{ ...cadre, left: 1040 }} />
      <div style={{ position: "absolute", bottom: 130, width: "100%", textAlign: "center", fontFamily: polices.etiquette, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: couleurs.or }}>
        ABONNEZ-VOUS · HDANSHISTOIRE
      </div>
    </AbsoluteFill>
  );
};

/** La phrase en or, mot par mot, sur un décor flouté et assombri. */
export const ScenePhraseOr: React.FC<{
  duree: number;
  fond: string;
  mots: Mot[]; // temps relatifs au début du plan
  auteur?: string;
  taille?: number;
}> = ({ duree, fond, mots, auteur, taille = 60 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sombre = interpolate(frame, [0, fps], [0.45, 0.82], borne);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.15 }} a={{ zoom: 1.25 }} assombrir={sombre} flou={10} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 170px" }}>
        <PhraseOr mots={mots} taille={taille} />
        {auteur ? (
          <div
            style={{
              marginTop: 40,
              fontFamily: polices.etiquette,
              fontWeight: 600,
              fontSize: 32,
              letterSpacing: 4,
              color: couleurs.braise,
              opacity: interpolate(frame / fps, [1, 1.6], [0, 1], borne),
            }}
          >
            — {auteur}
          </div>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Trois images côte à côte, qui apparaissent l'une après l'autre (trois armées). */
export const Triptyque: React.FC<{ duree: number; images: { src: string; x?: number; legende: string }[]; ecart?: number }> = ({
  duree,
  images,
  ecart = 0.5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const largeur = 1920 / images.length;
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      {images.map((im, i) => {
        const e = interpolate(t, [i * ecart, i * ecart + 0.6], [0, 1], { ...borne, easing: sortieDouce });
        const zoom = interpolate(t, [0, duree], [1.0, 1.08], borne);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: i * largeur,
              top: 0,
              width: largeur - (i < images.length - 1 ? 6 : 0),
              height: 1080,
              overflow: "hidden",
              opacity: e,
            }}
          >
            <Img
              src={staticFile(im.src)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: `${(im.x ?? 0.5) * 100}% 50%`,
                scale: String(zoom),
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 120,
                width: "100%",
                textAlign: "center",
                fontFamily: polices.titre,
                fontWeight: 700,
                fontSize: 44,
                letterSpacing: 4,
                color: couleurs.parchemin,
                textShadow: `0 2px 16px ${couleurs.cendre}, 0 0 6px ${couleurs.cendre}`,
              }}
            >
              {im.legende}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Les vœux lancés d'une tranchée à l'autre, chacun à son moment dans la voix. */
export const Voeux: React.FC<{ duree: number; lignes: { texte: string; a: number }[] }> = ({ duree, lignes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const fin = interpolate(t, [duree - 0.5, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 18, opacity: fin }}>
      {lignes.map((l, i) => {
        const e = interpolate(t, [l.a - 0.05, l.a + 0.4], [0, 1], { ...borne, easing: sortieDouce });
        return (
          <div
            key={i}
            style={{
              fontFamily: polices.citation,
              fontStyle: "italic",
              fontWeight: 500,
              fontSize: 78,
              color: couleurs.or,
              opacity: e,
              translate: `0 ${interpolate(e, [0, 1], [20, 0])}px`,
              textShadow: `0 2px 20px ${couleurs.cendre}, 0 0 40px ${couleurs.cendre}`,
            }}
          >
            {l.texte}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
