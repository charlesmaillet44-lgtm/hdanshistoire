import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Poussiere } from "../charte/Ambiance";
import { MarionnetteBuste } from "../charte/Marionnette";
import { PlanImage } from "../charte/Plans";
import { PhraseOr, type Mot } from "../charte/Textes";
import { borne, couleurs, polices } from "../charte/theme";

const D = "bir-hakeim";
const douce = Easing.bezier(0.45, 0, 0.55, 1);

/** Koenig en buste devant le fort flouté. `expression(t)` en secondes depuis le début du plan. */
export const SceneKoenig: React.FC<{
  duree: number;
  expression: (t: number) => string;
  cote?: "gauche" | "droite";
  assombrir?: number;
  yeuxFermes?: (t: number) => boolean;
}> = ({ duree, expression, cote = "droite", assombrir = 0.45, yeuxFermes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <PlanImage src={`${D}/C-decor-fort.jpg`} duree={duree} de={{ zoom: 1.35 }} a={{ zoom: 1.4 }} assombrir={assombrir} flou={9} />
      <AbsoluteFill
        style={{
          translate: `${interpolate(frame, [0, duree * fps], [cote === "droite" ? 20 : -20, 0], borne)}px 0`,
        }}
      >
        <MarionnetteBuste
          dossier={`${D}/koenig`}
          expression={expression}
          yeuxFermes={yeuxFermes}
          style={{ width: 860, [cote === "droite" ? "left" : "left"]: cote === "droite" ? 1000 : 60, bottom: -40 }}
        />
      </AbsoluteFill>
      <Poussiere nombre={25} vent={0.5} />
    </AbsoluteFill>
  );
};

/** Les soldats épuisés (détourés) devant le fort flouté. */
export const SceneSoldats: React.FC<{ duree: number; zoomA?: number }> = ({ duree, zoomA = 1.09 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <PlanImage src={`${D}/C-decor-fort.jpg`} duree={duree} de={{ zoom: 1.25 }} a={{ zoom: 1.3 }} assombrir={0.35} flou={6} />
      <AbsoluteFill
        style={{
          scale: String(interpolate(frame, [0, duree * fps], [1, zoomA], { ...borne, easing: douce })),
          transformOrigin: "55% 45%",
        }}
      >
        <Img src={staticFile(`${D}/soldats.png`)} style={{ position: "absolute", width: 1700, left: 110, top: 150 }} />
      </AbsoluteFill>
      <Poussiere nombre={35} vent={0.6} />
    </AbsoluteFill>
  );
};

/** La phrase : fond qui s'assombrit, Koenig dans la lumière, citation en or mot par mot. */
export const ScenePhrase: React.FC<{
  duree: number;
  citation: Mot[]; // temps relatifs au début du plan
  regarde: number; // relatif : Koenig ferme les yeux
  orgueil: number; // relatif : il les rouvre, déterminé
}> = ({ duree, citation, regarde, orgueil }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sombre = interpolate(frame, [0, fps], [0.45, 0.85], { ...borne, easing: douce });
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <PlanImage src={`${D}/C-decor-fort.jpg`} duree={duree} de={{ zoom: 1.4 }} a={{ zoom: 1.45 }} assombrir={sombre} flou={12} />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 23% 62%, rgba(212,168,75,0.22) 0%, rgba(28,26,23,0) 32%)`,
        }}
      />
      <AbsoluteFill
        style={{
          scale: String(interpolate(frame, [0, duree * fps], [1, 1.05], borne)),
          transformOrigin: "23% 90%",
        }}
      >
        <MarionnetteBuste
          dossier={`${D}/koenig`}
          expression={(t) => (t < orgueil ? "3" : "4")}
          yeuxFermes={(t) => t >= regarde && t < orgueil}
          style={{ width: 760, left: 40, bottom: -40, filter: "drop-shadow(-14px 0 28px rgba(212,168,75,0.35))" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ left: 760, width: 1060, justifyContent: "center", paddingBottom: 60 }}>
        <PhraseOr mots={citation} taille={72} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Citation d'un témoin (pas « la phrase » : en parchemin, pas en or), révélée au fil de la voix. */
export const SceneCitation: React.FC<{
  duree: number;
  mots: Mot[]; // temps relatifs au début du plan
  auteur: string;
  fond: string;
}> = ({ duree, mots, auteur, fond }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.1 }} a={{ zoom: 1.18 }} assombrir={0.78} flou={8} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 220px" }}>
        <div
          style={{
            fontFamily: polices.citation,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 58,
            lineHeight: 1.35,
            color: couleurs.parchemin,
            textAlign: "center",
            textShadow: `0 2px 18px ${couleurs.cendre}`,
          }}
        >
          {mots.map((m, i) => (
            <span
              key={i}
              style={{ opacity: interpolate(t, [m.debut - 0.05, m.debut + 0.3], [0.18, 1], borne) }}
            >
              {(i === 0 ? "« " : "") + m.mot + (i === mots.length - 1 ? " »" : "") + " "}
            </span>
          ))}
        </div>
        <div
          style={{
            marginTop: 40,
            fontFamily: polices.etiquette,
            fontWeight: 600,
            fontSize: 32,
            letterSpacing: 4,
            color: couleurs.braise,
            opacity: interpolate(t, [1, 1.6], [0, 1], borne),
          }}
        >
          — {auteur}
        </div>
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
        <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: couleurs.braise }}>
          HDANSHISTOIRE
        </div>
        <div style={{ height: 3, width: 120 + 240 * entree, background: couleurs.braise, margin: "26px auto" }} />
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 120, letterSpacing: 8, color: couleurs.parchemin }}>
          BIR HAKEIM
        </div>
        <div style={{ fontFamily: polices.citation, fontStyle: "italic", fontWeight: 500, fontSize: 44, color: couleurs.or, marginTop: 10 }}>
          26 mai – 11 juin 1942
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
      <PlanImage src={`${D}/C-decor-fort.jpg`} duree={duree} de={{ zoom: 1.2 }} a={{ zoom: 1.3 }} assombrir={0.8} flou={10} />
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center", fontFamily: polices.titre, fontWeight: 700, fontSize: 64, letterSpacing: 6, color: couleurs.parchemin }}>
        D'AUTRES HÉROS OUBLIÉS
      </div>
      {/* Zones réservées aux éléments de l'écran de fin YouTube (vidéo suggérée, abonnement). */}
      <div style={{ ...cadre, left: 240 }} />
      <div style={{ ...cadre, left: 1040 }} />
      <div style={{ position: "absolute", bottom: 130, width: "100%", textAlign: "center", fontFamily: polices.etiquette, fontWeight: 600, fontSize: 34, letterSpacing: 6, color: couleurs.or }}>
        ABONNEZ-VOUS · HDANSHISTOIRE
      </div>
    </AbsoluteFill>
  );
};

/** Personnage en buste (planche d'expressions détourée) devant un décor flouté. */
export const SceneBuste: React.FC<{
  duree: number;
  fond: string;
  dossier: string;
  ratio: number;
  expression: (t: number) => string;
  largeur?: number;
  cote?: "gauche" | "droite";
  assombrir?: number;
}> = ({ duree, fond, dossier, ratio, expression, largeur = 760, cote = "droite", assombrir = 0.5 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.25 }} a={{ zoom: 1.32 }} assombrir={assombrir} flou={10} />
      <AbsoluteFill
        style={{
          translate: `${interpolate(frame, [0, duree * fps], [cote === "droite" ? 24 : -24, 0], borne)}px 0`,
        }}
      >
        <MarionnetteBuste
          dossier={dossier}
          expression={expression}
          clignements={false}
          ratio={ratio}
          style={{ width: largeur, left: cote === "droite" ? 1880 - largeur : 60, bottom: -30 }}
        />
      </AbsoluteFill>
      <Poussiere nombre={20} vent={0.5} />
    </AbsoluteFill>
  );
};

/** Galerie de visages qui apparaissent un à un, côte à côte (la brigade). */
export const SceneGalerie: React.FC<{
  duree: number;
  fond: string;
  visages: { src: string; a: number }[]; // a : secondes depuis le début du plan
}> = ({ duree, fond, visages }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const largeur = 430;
  const ecart = (1920 - largeur * visages.length) / (visages.length + 1);
  return (
    <AbsoluteFill>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.25 }} a={{ zoom: 1.3 }} assombrir={0.55} flou={10} />
      {visages.map((v, i) => {
        const e = interpolate(t, [v.a, v.a + 0.6], [0, 1], { ...borne, easing: Easing.bezier(0.16, 1, 0.3, 1) });
        return (
          <Img
            key={i}
            src={staticFile(v.src)}
            style={{
              position: "absolute",
              width: largeur,
              left: ecart + i * (largeur + ecart),
              bottom: -20,
              opacity: e,
              translate: `0 ${interpolate(e, [0, 1], [60, 0])}px`,
              scale: String(1 + 0.02 * Math.sin(t / 1.8 + i)),
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
