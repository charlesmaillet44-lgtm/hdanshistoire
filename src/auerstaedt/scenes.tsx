import React from "react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Poussiere } from "../charte/Ambiance";
import { PlanImage, type Cadre } from "../charte/Plans";
import { PhraseOr, type Mot } from "../charte/Textes";
import { borne, couleurs, polices } from "../charte/theme";

const D = "auerstaedt";
const sortieDouce = Easing.bezier(0.16, 1, 0.3, 1);

/** Dimensions des bustes détourés (public/auerstaedt/bustes). */
export const BUSTES: Record<string, [number, number]> = {
  "davout-calme": [341, 352],
  "davout-crie": [344, 353],
  "davout-tete-nue": [343, 286],
  "davout-determine": [342, 353],
  "napoleon-calme": [562, 637],
  "napoleon-doute": [562, 637],
  "bernadotte-1": [309, 344],
  "bernadotte-2": [311, 343],
  "blucher-crie": [354, 378],
  "blucher-sombre": [320, 316],
  brunswick: [584, 647],
  roi: [577, 645],
  gudin: [409, 564],
  friant: [420, 564],
  morand: [424, 564],
};

/** Un buste détouré qui glisse doucement et respire. */
export const Buste: React.FC<{ nom: string; duree: number; largeur?: number; cote?: "gauche" | "droite"; style?: React.CSSProperties }> = ({
  nom,
  duree,
  largeur = 640,
  cote = "droite",
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const [w, h] = BUSTES[nom];
  const entree = interpolate(t, [0, 0.6], [0, 1], { ...borne, easing: sortieDouce });
  return (
    <Img
      src={staticFile(`${D}/bustes/${nom}.png`)}
      style={{
        position: "absolute",
        width: largeur,
        height: (largeur * h) / w,
        [cote === "droite" ? "right" : "left"]: 150,
        bottom: -12,
        opacity: entree,
        translate: `${interpolate(frame, [0, duree * fps], [cote === "droite" ? 20 : -20, 0], borne)}px ${interpolate(entree, [0, 1], [30, 0])}px`,
        scale: String(1 + Math.sin((t / 3.6) * Math.PI * 2) * 0.006),
        transformOrigin: "50% 100%",
        filter: "drop-shadow(0 0 30px rgba(28,26,23,0.6))",
        ...style,
      }}
    />
  );
};

/** Personnage en buste devant un décor flouté et assombri. */
export const SceneBuste: React.FC<{
  duree: number;
  fond: string;
  nom: string;
  largeur?: number;
  cote?: "gauche" | "droite";
  assombrir?: number;
}> = ({ duree, fond, nom, largeur, cote = "droite", assombrir = 0.5 }) => (
  <AbsoluteFill>
    <PlanImage src={fond} duree={duree} de={{ zoom: 1.2 }} a={{ zoom: 1.28 }} assombrir={assombrir} flou={9} />
    <Buste nom={nom} duree={duree} largeur={largeur} cote={cote} />
    <Poussiere nombre={18} vent={0.5} />
  </AbsoluteFill>
);

/** Clip Veo : extrait [depuis, depuis + duree du plan], ralenti si besoin, cadré. */
export const Clip: React.FC<{ src: string; duree: number; depuis?: number; jusqua?: number; cadre?: Cadre; zoomFin?: number }> = ({
  src,
  duree,
  depuis = 0,
  jusqua = 7.9,
  cadre = { zoom: 1.03 },
  zoomFin,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dispo = jusqua - depuis;
  const vitesse = Math.min(1, Math.max(0.6, dispo / duree));
  const z0 = cadre.zoom;
  const z = interpolate(frame, [0, duree * fps], [z0, zoomFin ?? z0 + 0.04], borne);
  const x = cadre.x ?? 0.5;
  const y = cadre.y ?? 0.5;
  const marge = (z - 1) / 2;
  const dx = Math.max(-marge, Math.min(marge, (0.5 - x) * z)) * 100;
  const dy = Math.max(-marge, Math.min(marge, (0.5 - y) * z)) * 100;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <Video
        src={staticFile(src)}
        trimBefore={Math.round(depuis * fps)}
        playbackRate={vitesse}
        volume={0}
        style={{ width: "100%", height: "100%", objectFit: "cover", translate: `${dx}% ${dy}%`, scale: String(z) }}
      />
    </AbsoluteFill>
  );
};

/** La phrase : Davout tête nue dans la lumière, la citation en or mot par mot. */
export const ScenePhrase: React.FC<{ duree: number; citation: Mot[] }> = ({ duree, citation }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sombre = interpolate(frame, [0, fps], [0.5, 0.86], borne);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <PlanImage src={`${D}/D16-davout-chapeau-retouche.jpg`} duree={duree} de={{ zoom: 1.35, x: 0.3 }} a={{ zoom: 1.4, x: 0.3 }} assombrir={sombre} flou={12} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 22% 62%, rgba(212,168,75,0.22) 0%, rgba(28,26,23,0) 34%)" }} />
      <AbsoluteFill style={{ scale: String(interpolate(frame, [0, duree * fps], [1, 1.05], borne)), transformOrigin: "22% 95%" }}>
        <Img
          src={staticFile(`${D}/bustes/davout-tete-nue.png`)}
          style={{ position: "absolute", width: 680, left: 30, bottom: -14, filter: "drop-shadow(-12px 0 28px rgba(212,168,75,0.35))" }}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{ left: 740, width: 1100, justifyContent: "center", paddingBottom: 40 }}>
        <PhraseOr mots={citation} taille={60} />
      </AbsoluteFill>
      <Poussiere nombre={25} vent={0.4} />
    </AbsoluteFill>
  );
};

/** Gros texte centré (chiffre ou formule), sur le plan en cours. */
export const GrosTexte: React.FC<{ duree: number; texte: string; sous?: string; couleur?: string }> = ({ duree, texte, sous, couleur = couleurs.parchemin }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const o = interpolate(t, [0, 0.35], [0, 1], borne) * interpolate(t, [duree - 0.4, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: o, textShadow: `0 3px 24px ${couleurs.cendre}, 0 0 8px ${couleurs.cendre}` }}>
      <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 130, color: couleur, letterSpacing: 4, scale: String(0.94 + 0.06 * interpolate(t, [0, 0.5], [0, 1], { ...borne, easing: sortieDouce })) }}>
        {texte}
      </div>
      {sous ? <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 38, color: couleurs.parchemin, letterSpacing: 3, marginTop: 6 }}>{sous}</div> : null}
    </AbsoluteFill>
  );
};

/** Bilan : lignes qui apparaissent une à une (temps relatifs au plan). */
export const Bilan: React.FC<{ duree: number; lignes: { a: number; chiffre: string; texte: string; couleur?: string }[] }> = ({ duree, lignes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sortie = interpolate(t, [duree - 0.5, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: sortie }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        {lignes.map((l, i) => {
          const e = interpolate(t, [l.a, l.a + 0.5], [0, 1], { ...borne, easing: sortieDouce });
          return (
            <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 30, opacity: e, translate: `${interpolate(e, [0, 1], [-30, 0])}px 0`, textShadow: `0 3px 20px ${couleurs.cendre}` }}>
              <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 104, color: l.couleur ?? couleurs.parchemin, minWidth: 420, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{l.chiffre}</div>
              <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 44, color: couleurs.parchemin, letterSpacing: 3 }}>{l.texte}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Carton de titre (générique de début). */
export const Generique: React.FC<{ duree: number }> = ({ duree }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entree = interpolate(t, [0.2, 1.2], [0, 1], { ...borne, easing: sortieDouce });
  const sortie = interpolate(t, [duree - 0.6, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre, justifyContent: "center", alignItems: "center" }}>
      <PlanImage src={`${D}/D13-brouillard-leve.jpg`} duree={duree} de={{ zoom: 1.15 }} a={{ zoom: 1.22 }} assombrir={0.82} flou={8} />
      <div style={{ position: "absolute", opacity: entree * sortie, textAlign: "center", scale: String(0.96 + 0.04 * entree) }}>
        <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: couleurs.braise }}>HDANSHISTOIRE</div>
        <div style={{ height: 3, width: 120 + 240 * entree, background: couleurs.braise, margin: "26px auto" }} />
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 120, letterSpacing: 8, color: couleurs.parchemin }}>AUERSTAEDT</div>
        <div style={{ fontFamily: polices.citation, fontStyle: "italic", fontWeight: 500, fontSize: 44, color: couleurs.or, marginTop: 10 }}>14 octobre 1806</div>
      </div>
    </AbsoluteFill>
  );
};

/** Écran de fin : deux emplacements pour les éléments YouTube et l'appel à s'abonner. */
export const EcranFin: React.FC<{ duree: number }> = ({ duree }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const o = interpolate(t, [0, 0.8], [0, 1], borne) * interpolate(t, [duree - 1, duree], [1, 0], borne);
  const cadre: React.CSSProperties = { position: "absolute", top: 380, width: 640, height: 360, border: `3px solid ${couleurs.braise}`, background: "rgba(232,220,192,0.05)" };
  return (
    <AbsoluteFill style={{ background: couleurs.cendre, opacity: o }}>
      <PlanImage src={`${D}/D24-soir-hauteurs.jpg`} duree={duree} de={{ zoom: 1.2 }} a={{ zoom: 1.3 }} assombrir={0.8} flou={10} />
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

/** Rapport de forces : un premier chiffre, puis « VS » et le second en dessous (temps relatifs au plan). */
export const Rapport: React.FC<{ duree: number; a: { chiffre: string; texte: string }; b: { chiffre: string; texte: string }; tB: number }> = ({ duree, a, b, tB }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sortie = interpolate(t, [duree - 0.5, duree], [1, 0], borne);
  const e1 = interpolate(t, [0, 0.5], [0, 1], { ...borne, easing: sortieDouce });
  const e2 = interpolate(t, [tB - 0.4, tB], [0, 1], { ...borne, easing: sortieDouce });
  const e3 = interpolate(t, [tB, tB + 0.5], [0, 1], { ...borne, easing: sortieDouce });
  const ligne = (x: { chiffre: string; texte: string }, couleur: string, e: number) => (
    <div style={{ textAlign: "center", opacity: e, translate: `0 ${interpolate(e, [0, 1], [20, 0])}px` }}>
      <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 130, lineHeight: 1, color: couleur, fontVariantNumeric: "tabular-nums" }}>{x.chiffre}</div>
      <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 36, color: couleurs.parchemin, letterSpacing: 3, marginTop: 6 }}>{x.texte}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: sortie, textShadow: `0 3px 24px ${couleurs.cendre}, 0 0 8px ${couleurs.cendre}` }}>
      {ligne(a, couleurs.parchemin, e1)}
      <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 56, color: couleurs.or, margin: "18px 0", opacity: e2, scale: String(0.8 + 0.2 * e2) }}>VS</div>
      {ligne(b, couleurs.braise, e3)}
    </AbsoluteFill>
  );
};
