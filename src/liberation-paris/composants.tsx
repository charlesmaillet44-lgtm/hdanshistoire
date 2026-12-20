import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { type Cadre, PlanImage } from "../charte/Plans";
import { Compteur, NomPersonnage } from "../charte/Textes";
import { borne, couleurs, polices } from "../charte/theme";
import { versParallelogramme } from "./scenes";

const sortieDouce = Easing.bezier(0.16, 1, 0.3, 1);
const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

// ---------------------------------------------------------------------------
// Cartes : fond Gemini (1920 × 1080) + zones, flèches, points et noms.
// Les coordonnées sont en pixels de la vidéo ; les temps, relatifs au plan.
// ---------------------------------------------------------------------------
type P = [number, number];
export type ElementCarte =
  | { type: "zone"; points: P[]; couleur: string; debut: number; opacite?: number; hachures?: boolean }
  | { type: "fleche"; points: P[]; couleur: string; debut: number; duree?: number; epaisseur?: number }
  | { type: "point"; x: number; y: number; debut: number; couleur?: string; rayon?: number }
  | { type: "nom"; x: number; y: number; texte: string; debut: number; taille?: number; couleur?: string; ancre?: "start" | "middle" | "end"; italique?: boolean };

export const BLEU = "#2E4A8B";
export const ROUGE = "#A3332B";
export const ENCRE = "#2A2520";

/** Courbe lissée (Catmull-Rom) passant par les points. */
const chemin = (pts: P[]) => {
  if (pts.length < 3) return `M${pts[0][0]},${pts[0][1]} L${pts[1][0]},${pts[1][1]}`;
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
};
const longueur = (pts: P[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0) * 1.08;

const Fleche: React.FC<{ e: Extract<ElementCarte, { type: "fleche" }>; t: number }> = ({ e, t }) => {
  const duree = e.duree ?? 1.6;
  const k = interpolate(t, [e.debut, e.debut + duree], [0, 1], { ...borne, easing: Easing.inOut(Easing.quad) });
  if (k <= 0) return null;
  const L = longueur(e.points);
  const ep = e.epaisseur ?? 14;
  const n = e.points.length;
  const [ax, ay] = e.points[n - 2];
  const [bx, by] = e.points[n - 1];
  const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  const tete = interpolate(k, [0.85, 1], [0, 1], borne);
  return (
    <g>
      <path d={chemin(e.points)} fill="none" stroke="rgba(250,245,230,0.75)" strokeWidth={ep + 8} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      <path d={chemin(e.points)} fill="none" stroke={e.couleur} strokeWidth={ep} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - k)} />
      <g transform={`translate(${bx},${by}) rotate(${ang}) scale(${tete})`}>
        <path d={`M${ep * 2.6},0 L${-ep * 1.2},${-ep * 2} L${-ep * 0.4},0 L${-ep * 1.2},${ep * 2} Z`} fill={e.couleur} stroke="rgba(250,245,230,0.75)" strokeWidth={4} />
      </g>
    </g>
  );
};

/** Marges rognées sur les fonds de carte (cadre dessiné), en pixels de l'image Gemini (1344 × 756). */
const ROGNAGE: Record<string, [number, number]> = {
  "C1bis-carte-france.jpg": [48, 27],
  "C2bis-carte-normandie-paris.jpg": [48, 27],
  "C3bis-carte-paris.jpg": [48, 27],
  "C4bis-carte-retirada.jpg": [30, 17],
};

export const CarteAnimee: React.FC<{
  src: string;
  duree: number;
  de?: Cadre;
  a?: Cadre;
  elements: ElementCarte[];
}> = ({ src, duree, de = { zoom: 1.03 }, a = { zoom: 1.1 }, elements }) => {
  const t = useT();
  const apparition = (debut: number) => interpolate(t, [debut, debut + 0.6], [0, 1], { ...borne, easing: sortieDouce });
  // Les coordonnées sont données sur la carte d'origine : on suit le rognage du cadre.
  const [mx, my] = ROGNAGE[src.split("/").pop() ?? ""] ?? [0, 0];
  const s = 1920 / 1344;
  const k = 1344 / (1344 - 2 * mx);
  return (
    <PlanImage src={src} duree={duree} de={de} a={a}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g transform={`scale(${k}) translate(${-mx * s},${-my * s})`}>
        <defs>
          <pattern id="hachures" patternUnits="userSpaceOnUse" width="22" height="22" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="22" stroke={ROUGE} strokeWidth="5" />
          </pattern>
        </defs>
        {elements.map((e, i) => {
          if (e.type === "zone") {
            const o = apparition(e.debut) * (e.opacite ?? 0.32);
            const d = `M${e.points.map((p) => p.join(",")).join(" L")} Z`;
            return (
              <g key={i} opacity={o}>
                <path d={d} fill={e.hachures ? "url(#hachures)" : e.couleur} stroke={e.couleur} strokeWidth={5} strokeDasharray="14 10" />
              </g>
            );
          }
          if (e.type === "fleche") return <Fleche key={i} e={e} t={t} />;
          if (e.type === "point") {
            const o = apparition(e.debut);
            return (
              <g key={i} opacity={o}>
                <circle cx={e.x} cy={e.y} r={(e.rayon ?? 13) * (0.6 + 0.4 * o)} fill={e.couleur ?? ROUGE} stroke="rgba(250,245,230,0.9)" strokeWidth={5} />
              </g>
            );
          }
          const o = apparition(e.debut);
          return (
            <text
              key={i}
              x={e.x}
              y={e.y + (1 - o) * 12}
              opacity={o}
              textAnchor={e.ancre ?? "middle"}
              style={{
                fontFamily: e.italique ? polices.citation : polices.titre,
                fontStyle: e.italique ? "italic" : "normal",
                fontWeight: 700,
                fontSize: e.taille ?? 44,
                letterSpacing: e.italique ? 1 : 3,
                fill: e.couleur ?? ENCRE,
                stroke: "rgba(250,245,230,0.92)",
                strokeWidth: 10,
                paintOrder: "stroke",
                strokeLinejoin: "round",
              }}
            >
              {e.texte}
            </text>
          );
        })}
        </g>
      </svg>
    </PlanImage>
  );
};

// ---------------------------------------------------------------------------
// Portrait : un buste découpé dans une planche de personnage, posé dans un cadre
// devant le décor flouté, avec le nom du personnage de l'autre côté.
// ---------------------------------------------------------------------------
export const Portrait: React.FC<{
  duree: number;
  src: string;
  /** Zone du buste dans la planche, en fractions [x0, y0, x1, y1]. */
  zone: [number, number, number, number];
  fond: string;
  nom?: string;
  role?: string;
  cote?: "gauche" | "droite";
  /** Seconde du plan où le nom apparaît. */
  nomA?: number;
}> = ({ duree, src, zone, fond, nom, role, cote = "gauche", nomA = 0.4 }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  const [x0, y0, x1, y1] = zone;
  const H = 820;
  const W = (H * (x1 - x0) * 1344) / ((y1 - y0) * 756);
  const entree = interpolate(t, [0, 0.8], [0, 1], { ...borne, easing: sortieDouce });
  const gauche = cote === "gauche" ? 170 : 1920 - 170 - W;
  return (
    <AbsoluteFill>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.2 }} a={{ zoom: 1.28 }} assombrir={0.62} flou={12} />
      <div
        style={{
          position: "absolute",
          left: gauche,
          top: (1080 - H) / 2 - 10,
          width: W,
          height: H,
          overflow: "hidden",
          border: `8px solid ${couleurs.parchemin}`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.6)`,
          background: "#DADADA",
          opacity: entree,
          translate: `${(1 - entree) * (cote === "gauche" ? -40 : 40)}px 0`,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            position: "absolute",
            width: W / (x1 - x0),
            height: H / (y1 - y0),
            left: (-x0 * W) / (x1 - x0),
            top: (-y0 * H) / (y1 - y0),
          }}
        />
      </div>
      {nom ? (
        <Sequence from={Math.round(nomA * fps)} layout="none">
          <NomPersonnage nom={nom} role={role ?? ""} cote={cote === "gauche" ? "droite" : "gauche"} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Citation en plein écran, morceau par morceau, sur un décor assombri.
// ---------------------------------------------------------------------------
export const Citation: React.FC<{
  duree: number;
  fond: string;
  morceaux: { texte: string; debut: number }[];
  auteur: string;
  taille?: number;
  guillemets?: boolean;
}> = ({ duree, fond, morceaux, auteur, taille = 60, guillemets = true }) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <PlanImage src={fond} duree={duree} de={{ zoom: 1.12 }} a={{ zoom: 1.2 }} assombrir={0.76} flou={9} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 200px" }}>
        <div
          style={{
            fontFamily: polices.citation,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: taille,
            lineHeight: 1.35,
            color: couleurs.parchemin,
            textAlign: "center",
            textShadow: `0 2px 18px ${couleurs.cendre}`,
          }}
        >
          {morceaux.map((m, i) => (
            <span key={i} style={{ opacity: interpolate(t, [m.debut - 0.1, m.debut + 0.4], [0.15, 1], borne) }}>
              {(i === 0 && guillemets ? "« " : "") + m.texte + (i === morceaux.length - 1 && guillemets ? " »" : "") + " "}
            </span>
          ))}
        </div>
        <div
          style={{
            marginTop: 44,
            fontFamily: polices.etiquette,
            fontWeight: 600,
            fontSize: 30,
            letterSpacing: 4,
            color: couleurs.braise,
            opacity: interpolate(t, [0.8, 1.4], [0, 1], borne),
          }}
        >
          {auteur}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** L'ordre d'Hitler, tapé lettre par lettre au téléscripteur (D13). */
export const PlanOrdre: React.FC<{ duree: number; texte: string; debut: number; fin: number; source: string }> = ({ duree, texte, debut, fin, source }) => {
  const t = useT();
  const n = Math.round(interpolate(t, [debut, fin], [0, texte.length], borne));
  const curseur = Math.floor(t * 2.5) % 2 === 0 ? "▌" : " ";
  return (
    <AbsoluteFill>
      <PlanImage src="liberation-paris/scenes/D13-teletype.jpg" duree={duree} de={{ zoom: 1.1, x: 0.45 }} a={{ zoom: 1.22, x: 0.42, y: 0.45 }} assombrir={0.55} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 230px" }}>
        <div
          style={{
            background: "rgba(236,228,206,0.94)",
            padding: "46px 60px",
            boxShadow: "0 18px 50px rgba(0,0,0,0.55)",
            fontFamily: "'Courier New', 'Liberation Mono', 'DejaVu Sans Mono', monospace",
            fontWeight: 700,
            fontSize: 50,
            lineHeight: 1.4,
            color: "#26221D",
            letterSpacing: 1,
            opacity: interpolate(t, [0, 0.5], [0, 1], borne),
          }}
        >
          <div style={{ fontSize: 26, letterSpacing: 6, color: ROUGE, marginBottom: 22 }}>{source}</div>
          {texte.slice(0, n)}
          <span style={{ opacity: 0.8 }}>{n < texte.length ? curseur : ""}</span>
          <span style={{ visibility: "hidden" }}>{texte.slice(n + 1)}</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Sous-titres d'une archive sonore : un morceau à la fois, en bas de l'image. */
export const SousTitres: React.FC<{ morceaux: { texte: string; debut: number; fin: number }[] }> = ({ morceaux }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 110 }}>
      {morceaux.map((m, i) => {
        const o = interpolate(t, [m.debut, m.debut + 0.2, m.fin - 0.15, m.fin], [0, 1, 1, 0], borne);
        if (o <= 0) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              bottom: 110,
              maxWidth: 1500,
              textAlign: "center",
              opacity: o,
              fontFamily: polices.citation,
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 58,
              lineHeight: 1.25,
              color: couleurs.parchemin,
              background: "rgba(28,26,23,0.62)",
              padding: "12px 34px",
            }}
          >
            {m.texte}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Grand compteur posé sur une image (chiffres clés). */
export const PlanCompteur: React.FC<{ duree: number; src: string; de?: Cadre; a?: Cadre; valeur: number; legende: string; a_s: number; assombrir?: number }> = ({
  duree,
  src,
  de,
  a,
  valeur,
  legende,
  a_s,
  assombrir = 0.45,
}) => {
  const t = useT();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <PlanImage src={src} duree={duree} de={de} a={a} assombrir={interpolate(t, [a_s - 0.3, a_s + 0.3], [0, assombrir], borne)} />
      <Decale debut={a_s * fps}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <Compteur valeur={valeur} legende={legende} duree={1.6} />
        </AbsoluteFill>
      </Decale>
    </AbsoluteFill>
  );
};

/** Décale le temps d'un enfant animé. */
const Decale: React.FC<{ debut: number; children: React.ReactNode }> = ({ debut, children }) => (
  <Sequence from={Math.round(debut)} layout="none">
    {children}
  </Sequence>
);

/** Inscriptions peintes : noms de batailles sur le half-track, « Mort aux cons » sur la jeep. */
export const Peinture: React.FC<{
  coins: P[];
  texte: string;
  debut: number;
  largeur?: number;
  hauteur?: number;
  taille?: number;
}> = ({ coins, texte, debut, largeur = 1000, hauteur = 200, taille = 120 }) => {
  const t = useT();
  const o = interpolate(t, [debut, debut + 0.5], [0, 0.88], borne);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: largeur, height: hauteur, transformOrigin: "0 0", transform: versParallelogramme(largeur, hauteur, coins), opacity: o }}>
      <div
        style={{
          width: largeur,
          height: hauteur,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: polices.etiquette,
          fontWeight: 800,
          fontSize: taille,
          letterSpacing: 6,
          color: "#F1EDE2",
          textShadow: "0 0 2px rgba(0,0,0,0.35)",
          whiteSpace: "nowrap",
        }}
      >
        {texte}
      </div>
    </div>
  );
};

/** Liste de noms qui s'affichent un à un (les batailles d'Espagne). */
export const ListeNoms: React.FC<{ noms: { texte: string; debut: number }[] }> = ({ noms }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "flex-end", paddingRight: 130 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-end" }}>
        {noms.map((n, i) => {
          const o = interpolate(t, [n.debut, n.debut + 0.45], [0, 1], { ...borne, easing: sortieDouce });
          return (
            <div
              key={i}
              style={{
                opacity: o,
                translate: `${(1 - o) * 40}px 0`,
                fontFamily: polices.titre,
                fontWeight: 700,
                fontSize: 76,
                letterSpacing: 6,
                color: couleurs.parchemin,
                textShadow: `0 3px 22px ${couleurs.cendre}, 0 0 6px ${couleurs.cendre}`,
              }}
            >
              {n.texte}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Photo d'agence : image désaturée, bord blanc, légende tapée en anglais. */
export const PhotoAgence: React.FC<{ duree: number; src: string; legende: string; debutLegende: number }> = ({ duree, src, legende, debutLegende }) => {
  const t = useT();
  const n = Math.round(interpolate(t, [debutLegende, debutLegende + 1.8], [0, legende.length], borne));
  const entree = interpolate(t, [0, 0.7], [0, 1], { ...borne, easing: sortieDouce });
  return (
    <AbsoluteFill style={{ background: couleurs.cendre, justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          width: 1280,
          padding: "26px 26px 110px",
          background: "#EFEBE1",
          boxShadow: "0 24px 70px rgba(0,0,0,0.7)",
          rotate: `${-1.5 + 0.5 * entree}deg`,
          scale: String(interpolate(t, [0, duree], [0.98, 1.04], borne)),
          opacity: entree,
          position: "relative",
        }}
      >
        <div style={{ width: 1228, height: 691, overflow: "hidden" }}>
          <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.08) sepia(0.15)" }} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            bottom: 34,
            fontFamily: "'Courier New', 'Liberation Mono', monospace",
            fontWeight: 700,
            fontSize: 38,
            color: "#26221D",
          }}
        >
          {legende.slice(0, n)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Écran de fin : emplacements pour les éléments YouTube et appel à s'abonner. */
export const EcranFin: React.FC<{ duree: number; fond: string }> = ({ duree, fond }) => {
  const t = useT();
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
