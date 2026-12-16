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
import { borne, couleurs, polices } from "../charte/theme";

/**
 * Carte peinte (image Gemini 16:9) avec calques animés.
 * Toutes les positions sont en fractions de l'image (0..1), le temps en secondes
 * depuis le début du plan.
 */

export type Pt = [number, number];
export const W = 1920;
export const H = 1080;
const P = ([x, y]: Pt): Pt => [x * W, y * H];

const doux = Easing.bezier(0.65, 0, 0.35, 1);
const encre = "#2B2520";
const halo = couleurs.parchemin;
export const prusse = "#26262B";
export const orangePrusse = "#D9822B";

export type Camera = { t: number; zoom: number; x: number; y: number };

/** Caméra : suite d'images clés, interpolées en douceur, sans jamais montrer les bords. */
export const useCamera = (cles: Camera[]) => {
  const t = useT();
  let c = cles[0];
  for (let i = 0; i < cles.length - 1; i++) {
    const a = cles[i];
    const b = cles[i + 1];
    if (t >= a.t && t <= b.t) {
      const k = doux((t - a.t) / Math.max(b.t - a.t, 0.01));
      c = {
        t,
        zoom: a.zoom * Math.pow(b.zoom / a.zoom, k),
        x: a.x + (b.x - a.x) * k,
        y: a.y + (b.y - a.y) * k,
      };
    } else if (t > b.t) c = b;
  }
  const z = c.zoom;
  const mx = ((z - 1) / 2) * W;
  const my = ((z - 1) / 2) * H;
  const dx = Math.max(-mx, Math.min(mx, (0.5 - c.x) * W * z));
  const dy = Math.max(-my, Math.min(my, (0.5 - c.y) * H * z));
  return { z, transform: `translate(${dx}px, ${dy}px) scale(${z})` };
};

/** Décalage de temps : permet de caler tous les calques sur le temps absolu de la voix. */
export const Decalage = React.createContext(0);

export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps + React.useContext(Decalage);
};

const progression = (t: number, a: number, duree: number) =>
  interpolate(t, [a, a + duree], [0, 1], { ...borne, easing: doux });
const apparition = (t: number, a: number, duree = 0.5) =>
  interpolate(t, [a, a + duree], [0, 1], borne);

/** Fond de carte + calques SVG, le tout sous la même caméra. */
export const CarteImage: React.FC<{
  src: string;
  camera: Camera[];
  children: (z: number) => React.ReactNode;
  filtre?: string;
}> = ({ src, camera, children, filtre }) => {
  const { z, transform } = useCamera(camera);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <AbsoluteFill style={{ transform, transformOrigin: "50% 50%" }}>
        <Img src={staticFile(src)} style={{ width: W, height: H, filter: filtre }} />
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
          {children(z)}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Chemin lissé (Catmull-Rom → Bézier). */
const lisse = (pts: Pt[]) => {
  const p = pts.map(P);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    d += ` C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return { d, p };
};

/** Point et direction à la fraction k d'une polyligne lissée (échantillonnage). */
const surChemin = (pts: Pt[], k: number): { x: number; y: number; angle: number } => {
  const p = pts.map(P);
  const ech: Pt[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let j = 0; j <= 30; j++) {
      const s = j / 30;
      const u = 1 - s;
      ech.push([
        u * u * u * p1[0] + 3 * u * u * s * c1[0] + 3 * u * s * s * c2[0] + s * s * s * p2[0],
        u * u * u * p1[1] + 3 * u * u * s * c1[1] + 3 * u * s * s * c2[1] + s * s * s * p2[1],
      ]);
    }
  }
  const L = [0];
  for (let i = 1; i < ech.length; i++) L.push(L[i - 1] + Math.hypot(ech[i][0] - ech[i - 1][0], ech[i][1] - ech[i - 1][1]));
  const cible = L[L.length - 1] * k;
  let i = L.findIndex((l) => l >= cible);
  if (i < 1) i = 1;
  const [x, y] = ech[i];
  const [x0, y0] = ech[i - 1];
  return { x, y, angle: (Math.atan2(y - y0, x - x0) * 180) / Math.PI };
};

/** Flèche de mouvement qui se trace. */
export const Fleche: React.FC<{
  points: Pt[];
  a: number;
  duree?: number;
  couleur?: string;
  epaisseur?: number;
  z: number;
  disparait?: number;
}> = ({ points, a, duree = 1.6, couleur = couleurs.bleuFrance, epaisseur = 14, z, disparait }) => {
  const t = useT();
  const k = progression(t, a, duree);
  if (k <= 0) return null;
  const o = disparait === undefined ? 1 : 1 - apparition(t, disparait, 0.6);
  const { d } = lisse(points);
  const ep = epaisseur / Math.sqrt(z);
  const bout = surChemin(points, Math.max(k, 0.02));
  const s = ep * 2.6;
  return (
    <g opacity={0.92 * o}>
      <path d={d} pathLength={1} fill="none" stroke={halo} strokeOpacity={0.55} strokeWidth={ep + 6 / z} strokeLinecap="round" strokeDasharray={`${k} 1`} />
      <path d={d} pathLength={1} fill="none" stroke={couleur} strokeWidth={ep} strokeLinecap="round" strokeDasharray={`${k} 1`} />
      <path
        d={`M${s * 0.6} 0 L${-s * 0.4} ${-s * 0.5} L${-s * 0.15} 0 L${-s * 0.4} ${s * 0.5} Z`}
        fill={couleur}
        stroke={halo}
        strokeWidth={2 / z}
        transform={`translate(${bout.x} ${bout.y}) rotate(${bout.angle})`}
      />
    </g>
  );
};

/** Nom de lieu, avec un halo parchemin pour rester lisible. */
export const Lieu: React.FC<{
  nom: string;
  pos: Pt;
  a: number;
  z: number;
  taille?: number;
  point?: boolean;
  dx?: number;
  dy?: number;
  ancre?: "start" | "middle" | "end";
  couleur?: string;
  disparait?: number;
}> = ({ nom, pos, a, z, taille = 34, point = true, dx = 0, dy = -24, ancre = "middle", couleur = encre, disparait }) => {
  const t = useT();
  const o = apparition(t, a) * (disparait === undefined ? 1 : 1 - apparition(t, disparait));
  if (o <= 0) return null;
  const [x, y] = P(pos);
  const k = 1 / z;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${k})`}>
      {point ? <circle r={7} fill={couleur} stroke={halo} strokeWidth={3} /> : null}
      <text
        x={dx}
        y={dy}
        textAnchor={ancre}
        fontFamily={polices.titre}
        fontWeight={700}
        fontSize={taille}
        letterSpacing={3}
        fill={couleur}
        stroke={halo}
        strokeWidth={7}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {nom}
      </text>
    </g>
  );
};

/** Tracé qui pulse (rivière à dos, par exemple). */
export const Surligne: React.FC<{ points: Pt[]; a: number; z: number; couleur?: string; fin?: number }> = ({
  points,
  a,
  z,
  couleur = couleurs.rougeFrance,
  fin,
}) => {
  const t = useT();
  const k = progression(t, a, 1.4);
  if (k <= 0) return null;
  const sortie = fin === undefined ? 1 : 1 - apparition(t, fin, 0.8);
  const pulse = 0.55 + 0.25 * Math.sin((t - a) * 5);
  const { d } = lisse(points);
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={couleur}
      strokeOpacity={pulse * sortie * 0.75}
      strokeWidth={30 / Math.sqrt(z)}
      strokeLinecap="round"
      strokeDasharray={`${k} 1`}
    />
  );
};

/** Symbole d'unité (style carte d'état-major) : rectangle, cavalerie barrée en diagonale. */
export const Unite: React.FC<{
  de: Pt;
  a?: Pt;
  t0?: number;
  t1?: number;
  apparait: number;
  disparait?: number;
  camp: "fr" | "pr";
  cavalerie?: boolean;
  nom?: string;
  z: number;
  echelle?: number;
  /** Trajet en plusieurs étapes : position atteinte au temps t (remplace de/a). */
  trajet?: { t: number; p: Pt }[];
}> = ({ de, a, t0, t1, apparait, disparait, camp, cavalerie, nom, z, echelle = 1, trajet }) => {
  const t = useT();
  const o = apparition(t, apparait, 0.6) * (disparait === undefined ? 1 : 1 - apparition(t, disparait, 0.5));
  if (o <= 0) return null;
  let pos: Pt;
  if (trajet) {
    pos = trajet[0].p;
    for (let i = 0; i < trajet.length - 1; i++) {
      const A = trajet[i];
      const B = trajet[i + 1];
      if (t >= B.t) pos = B.p;
      else if (t > A.t) {
        const k = doux((t - A.t) / (B.t - A.t));
        pos = [A.p[0] + (B.p[0] - A.p[0]) * k, A.p[1] + (B.p[1] - A.p[1]) * k];
        break;
      } else break;
    }
  } else {
    const k = a && t0 !== undefined && t1 !== undefined ? progression(t, t0, t1 - t0) : 0;
    const fin = a ?? de;
    pos = [de[0] + (fin[0] - de[0]) * k, de[1] + (fin[1] - de[1]) * k];
  }
  const [x, y] = P(pos);
  const w = 74;
  const h = 46;
  const fond = camp === "fr" ? couleurs.bleuFrance : prusse;
  const trait = camp === "fr" ? couleurs.parchemin : orangePrusse;
  const s = (echelle / Math.sqrt(z)) * (0.85 + 0.15 * o);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} rx={3} fill={halo} opacity={0.6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={2} fill={fond} stroke={trait} strokeWidth={4} />
      {cavalerie ? (
        <line x1={-w / 2} y1={h / 2} x2={w / 2} y2={-h / 2} stroke={trait} strokeWidth={4} />
      ) : (
        <>
          <line x1={-w / 2} y1={-h / 2} x2={w / 2} y2={h / 2} stroke={trait} strokeWidth={4} />
          <line x1={-w / 2} y1={h / 2} x2={w / 2} y2={-h / 2} stroke={trait} strokeWidth={4} />
        </>
      )}
      {camp === "fr" ? (
        <g>
          <rect x={-w / 2} y={-h / 2 - 12} width={w / 3} height={9} fill={couleurs.bleuFrance} stroke={encre} strokeWidth={1.5} />
          <rect x={-w / 6} y={-h / 2 - 12} width={w / 3} height={9} fill="#F2ECDD" stroke={encre} strokeWidth={1.5} />
          <rect x={w / 6} y={-h / 2 - 12} width={w / 3} height={9} fill={couleurs.rougeFrance} stroke={encre} strokeWidth={1.5} />
        </g>
      ) : null}
      {nom ? (
        <text
          y={h / 2 + 40}
          textAnchor="middle"
          fontFamily={polices.titre}
          fontWeight={700}
          fontSize={30}
          letterSpacing={2}
          fill={camp === "fr" ? couleurs.bleuFrance : prusse}
          stroke={halo}
          strokeWidth={7}
          paintOrder="stroke"
        >
          {nom}
        </text>
      ) : null}
    </g>
  );
};

/** Carré d'infanterie vu de dessus : quatre faces, baïonnettes vers l'extérieur. */
export const Carre: React.FC<{
  pos: Pt;
  apparait: number;
  disparait?: number;
  z: number;
  taille?: number;
  baionnettes?: number; // temps d'apparition des baïonnettes
}> = ({ pos, apparait, disparait, z, taille = 34, baionnettes }) => {
  const t = useT();
  const o = apparition(t, apparait, 0.5) * (disparait === undefined ? 1 : 1 - apparition(t, disparait, 0.5));
  if (o <= 0) return null;
  const [x, y] = P(pos);
  const s = (1 / Math.sqrt(z)) * interpolate(apparition(t, apparait, 0.5), [0, 1], [0.4, 1]);
  const c = taille;
  const kb = baionnettes === undefined ? 1 : progression(t, baionnettes, 0.8);
  const pointes: React.ReactNode[] = [];
  const n = 5;
  for (let cote = 0; cote < 4; cote++) {
    for (let i = 0; i < n; i++) {
      const u = -c / 2 + ((i + 0.5) * c) / n;
      const l = 7 + 9 * kb;
      const [x1, y1, x2, y2] =
        cote === 0 ? [u, -c / 2, u, -c / 2 - l] : cote === 1 ? [c / 2, u, c / 2 + l, u] : cote === 2 ? [u, c / 2, u, c / 2 + l] : [-c / 2, u, -c / 2 - l, u];
      pointes.push(<line key={`${cote}-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={encre} strokeWidth={2.2} opacity={kb} />);
    }
  }
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-c / 2 - 6} y={-c / 2 - 6} width={c + 12} height={c + 12} fill={halo} opacity={0.55} />
      {pointes}
      <rect x={-c / 2} y={-c / 2} width={c} height={c} fill="none" stroke={couleurs.bleuFrance} strokeWidth={9} />
      <rect x={-c / 2} y={-c / 2} width={c} height={c} fill="none" stroke={encre} strokeWidth={1.5} />
    </g>
  );
};

/** Brouillard : grandes nappes claires qui dérivent lentement. `force` 0..1, `ouest` concentre la brume à gauche. */
export const Brouillard: React.FC<{ force: number; ouest?: number }> = ({ force, ouest = 0 }) => {
  const t = useT();
  if (force <= 0) return null;
  const nappes = [
    { x: 15, y: 30, r: 45, v: 0.9 },
    { x: 40, y: 60, r: 50, v: -0.7 },
    { x: 70, y: 25, r: 40, v: 0.6 },
    { x: 85, y: 70, r: 45, v: -0.5 },
    { x: 30, y: 85, r: 40, v: 0.8 },
    { x: 55, y: 40, r: 35, v: -0.9 },
  ];
  const c = "rgba(236,230,214,";
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {nappes.map((n, i) => {
        const poidsOuest = 1 - ouest * Math.min(1, n.x / 60);
        return (
          <AbsoluteFill
            key={i}
            style={{
              background: `radial-gradient(ellipse ${n.r * 1.6}% ${n.r}% at ${n.x + n.v * t * 0.6}% ${n.y + Math.sin(t * 0.3 + i) * 2}%, ${c}${0.5 * force * poidsOuest}) 0%, ${c}0) 70%)`,
            }}
          />
        );
      })}
      {ouest > 0 ? (
        <AbsoluteFill
          style={{
            background: `linear-gradient(90deg, ${c}${0.6 * force * ouest}) 0%, ${c}${0.3 * force * ouest}) 35%, ${c}0) 62%)`,
          }}
        />
      ) : null}
      <AbsoluteFill style={{ background: `${c}${0.05 * force})` }} />
    </AbsoluteFill>
  );
};

/** Anneau qui pulse : point de rencontre, danger. */
export const Anneau: React.FC<{ pos: Pt; a: number; fin?: number; z: number; rayon?: number; couleur?: string }> = ({
  pos,
  a,
  fin,
  z,
  rayon = 70,
  couleur = couleurs.rougeFrance,
}) => {
  const t = useT();
  const o = apparition(t, a, 0.4) * (fin === undefined ? 1 : 1 - apparition(t, fin, 0.5));
  if (o <= 0) return null;
  const [x, y] = P(pos);
  const k = progression(t, a, 0.8);
  const pulse = 1 + 0.08 * Math.sin((t - a) * 6);
  const r = (rayon * pulse) / Math.sqrt(z);
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={couleur} fillOpacity={0.12} stroke={couleur} strokeWidth={7 / Math.sqrt(z)} pathLength={1} strokeDasharray={`${k} 1`} transform={`rotate(-90 ${x} ${y})`} />
      <circle cx={x} cy={y} r={r + 16 / Math.sqrt(z)} fill="none" stroke={couleur} strokeWidth={2.5 / Math.sqrt(z)} strokeDasharray={`${12 / z} ${10 / z}`} transform={`rotate(${t * 15} ${x} ${y})`} />
    </g>
  );
};

/** Trait de tir (artillerie) : pointillés qui défilent de la batterie vers la cible. */
export const Tir: React.FC<{ de: Pt; vers: Pt; a: number; fin: number; z: number }> = ({ de, vers, a, fin, z }) => {
  const t = useT();
  const o = apparition(t, a, 0.4) * (1 - apparition(t, fin, 0.5));
  if (o <= 0) return null;
  const [x1, y1] = P(de);
  const [x2, y2] = P(vers);
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={couleurs.braise} strokeWidth={5 / Math.sqrt(z)} strokeLinecap="round" strokeDasharray={`${14 / z} ${16 / z}`} strokeDashoffset={-t * 80} opacity={o * 0.9} />
  );
};
