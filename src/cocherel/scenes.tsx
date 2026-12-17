import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Poussiere } from "../charte/Ambiance";
import { PlanImage } from "../charte/Plans";
import { PhraseOr, type Mot } from "../charte/Textes";
import { borne, couleurs, polices } from "../charte/theme";

const D = "cocherel";
const R = `${D}/personnages/rognes`;
const douce = Easing.bezier(0.45, 0, 0.55, 1);

/**
 * Personnage détouré devant un décor flouté et assombri.
 * `images(t)` : image à afficher selon le temps (s) — changement en fondu.
 */
export const ScenePerso: React.FC<{
  duree: number;
  fond: string;
  images: (t: number) => string; // ex. "P2-1"
  hauteur?: number; // px à l'écran
  cote?: "gauche" | "droite" | "centre";
  assombrir?: number;
  bas?: number;
}> = ({ duree, fond, images, hauteur = 760, cote = "droite", assombrir = 0.5, bas = -10 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const actuelle = images(t);
  const avant = images(Math.max(0, t - 0.35));
  // Fondu enchaîné lors d'un changement d'image.
  let k = 1;
  if (avant !== actuelle) {
    for (let i = 1; i <= Math.round(0.35 * fps); i++) {
      if (images(t - i / fps) !== actuelle) {
        k = (i - 1) / (0.35 * fps);
        break;
      }
    }
  }
  const glisse = interpolate(t, [0, duree], [cote === "gauche" ? -22 : 22, 0], borne);
  const position: React.CSSProperties =
    cote === "droite" ? { right: 110 } : cote === "gauche" ? { left: 110 } : { left: "50%", translate: "-50% 0" };
  const souffle = 1 + 0.006 * Math.sin((t / 3.2) * Math.PI * 2);
  const img = (nom: string, o: number) => (
    <Img
      src={staticFile(`${R}/${nom}.png`)}
      style={{
        position: "absolute",
        bottom: bas,
        height: hauteur,
        ...position,
        opacity: o,
        scale: String(souffle),
        transformOrigin: "50% 100%",
        filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.55))",
      }}
    />
  );
  return (
    <AbsoluteFill>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.25 }} a={{ zoom: 1.32 }} assombrir={assombrir} flou={9} />
      <AbsoluteFill style={{ translate: `${glisse}px 0` }}>
        {avant !== actuelle && k < 1 ? img(avant, 1 - k) : null}
        {img(actuelle, k)}
      </AbsoluteFill>
      <Poussiere nombre={22} vent={0.5} />
    </AbsoluteFill>
  );
};

/** La phrase : Du Guesclin dans la lumière, citation en or mot par mot. */
export const ScenePhrase: React.FC<{
  duree: number;
  fond: string;
  citation: Mot[]; // temps relatifs au début du plan
  bascule: number; // relatif : l'expression devient déterminée
}> = ({ duree, fond, citation, bascule }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sombre = interpolate(frame, [0, fps], [0.45, 0.85], { ...borne, easing: douce });
  const expr = t < bascule ? "P4-1" : "P4-2";
  const k = interpolate(t, [bascule, bascule + 0.4], [0, 1], borne);
  const style = (o: number): React.CSSProperties => ({
    position: "absolute",
    left: 30,
    bottom: -10,
    height: 820,
    opacity: o,
    filter: "drop-shadow(-14px 0 28px rgba(212,168,75,0.35))",
  });
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.4 }} a={{ zoom: 1.45 }} assombrir={sombre} flou={12} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 22% 62%, rgba(212,168,75,0.22) 0%, rgba(28,26,23,0) 32%)" }} />
      <AbsoluteFill style={{ scale: String(interpolate(frame, [0, duree * fps], [1, 1.05], borne)), transformOrigin: "22% 90%" }}>
        {expr === "P4-2" ? <Img src={staticFile(`${R}/P4-1.png`)} style={style(1 - k)} /> : null}
        <Img src={staticFile(`${R}/${expr}.png`)} style={style(expr === "P4-2" ? k : 1)} />
      </AbsoluteFill>
      <AbsoluteFill style={{ left: 820, width: 1020, justifyContent: "center", paddingBottom: 40 }}>
        <PhraseOr mots={citation} taille={66} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Carton de titre (générique de début). */
export const Generique: React.FC<{ duree: number }> = ({ duree }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entree = interpolate(t, [0.2, 1.2], [0, 1], { ...borne, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const sortie = interpolate(t, [duree - 0.6, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre, justifyContent: "center", alignItems: "center" }}>
      <div style={{ opacity: entree * sortie, textAlign: "center", scale: String(0.96 + 0.04 * entree) }}>
        <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: couleurs.braise }}>HDANSHISTOIRE</div>
        <div style={{ height: 3, width: 120 + 240 * entree, background: couleurs.braise, margin: "26px auto" }} />
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 120, letterSpacing: 8, color: couleurs.parchemin }}>COCHEREL</div>
        <div style={{ fontFamily: polices.citation, fontStyle: "italic", fontWeight: 500, fontSize: 44, color: couleurs.or, marginTop: 10 }}>16 mai 1364</div>
      </div>
    </AbsoluteFill>
  );
};

/** Écran de fin : deux emplacements pour les éléments YouTube et l'appel à s'abonner. */
export const EcranFin: React.FC<{ duree: number; fond: string }> = ({ duree, fond }) => {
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
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.2 }} a={{ zoom: 1.3 }} assombrir={0.8} flou={10} />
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

/**
 * V5 animée : travelling lent dans la nécropole de Saint-Denis, des gisants des rois
 * vers celui du chevalier, avec rayons de lumière des vitraux et poussière en suspension.
 */
export const SceneSaintDenis: React.FC<{ duree: number; fond: string }> = ({ duree, fond }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const rayons = [
    { x: 22, l: 140, a: 0.22, p: 0 },
    { x: 36, l: 90, a: 0.16, p: 1.7 },
    { x: 58, l: 170, a: 0.2, p: 3.1 },
    { x: 74, l: 110, a: 0.14, p: 4.4 },
  ];
  const derive = interpolate(t, [0, duree], [0, -60], borne);
  return (
    <AbsoluteFill>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.65, x: 0.2, y: 0.45 }} a={{ zoom: 1.3, x: 0.6, y: 0.62 }} />
      <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
        {rayons.map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `calc(${r.x}% + ${derive}px)`,
              top: -200,
              width: r.l,
              height: 1600,
              transformOrigin: "top center",
              rotate: "-24deg",
              background: "linear-gradient(to bottom, rgba(255,236,190,0.9), rgba(255,226,170,0.35) 55%, rgba(255,226,170,0))",
              filter: "blur(18px)",
              opacity: 1.8 * r.a * (0.75 + 0.25 * Math.sin(t * 0.9 + r.p)),
            }}
          />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(20,16,12,0.45))" }} />
    </AbsoluteFill>
  );
};
