import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { borne, couleurs, polices } from "./theme";

/**
 * Carte « parchemin » de l'Afrique du Nord (projection équirectangulaire simple).
 * Le trait de côte est volontairement approximatif : c'est une carte d'illustration,
 * dessinée à la main, pas une carte d'état-major.
 */

export type LonLat = [number, number];

const COS = Math.cos((31 * Math.PI) / 180);
const ECHELLE = 100; // unités SVG par degré de latitude
export const projeter = ([lon, lat]: LonLat): [number, number] => [
  lon * ECHELLE * COS,
  -lat * ECHELLE,
];

const encre = "#3B3026";
const mer = "#C9BC9A";
const terre = couleurs.parchemin;

// Côte méditerranéenne, d'ouest en est (lon, lat).
const COTE: LonLat[] = [
  [-5, 35.5], [5, 36.8], [8, 34.2], [10.2, 33.8], [11.5, 33.2], [12.5, 32.8], [13.2, 32.9], [14.3, 32.5],
  [15.2, 32.3], [15.4, 31.8], [16.6, 31.2], [17.8, 30.9], [18.6, 30.4], [19.6, 30.4],
  [20.1, 31.0], [20.0, 31.6], [20.1, 32.1], [20.6, 32.6], [21.4, 32.9], [22.2, 32.9],
  [22.7, 32.75], [23.1, 32.5], [23.15, 32.2], [24.0, 32.05], [24.7, 31.95], [25.15, 31.6],
  [25.9, 31.6], [27.2, 31.4], [28.3, 31.1], [28.95, 30.85], [29.9, 31.2], [30.4, 31.45],
  [31.0, 31.55], [31.8, 31.5], [32.3, 31.27], [33.0, 31.1], [34.2, 31.3], [34.6, 31.8],
  [35.0, 32.8], [35.6, 34.5], [36, 35.5], [36, 37.5], [45, 37.5],
];
// Golfe de Suez et mer Rouge (de Suez vers le sud, côté ouest, puis retour côté est).
const MER_ROUGE: LonLat[] = [
  [32.55, 29.95], [32.65, 29.3], [33.0, 28.6], [33.6, 27.8], [34.2, 26.8], [35.0, 25.5],
  [36.5, 23.5], [38, 23.5], [38, 27.5], [35.0, 28.0], [34.4, 27.9], [33.9, 28.4],
  [33.2, 29.2], [32.7, 29.95],
];
const NIL: LonLat[] = [[31.0, 24.0], [31.3, 26.0], [30.8, 27.5], [31.2, 29.0], [31.24, 30.04]];
const DELTA: LonLat[][] = [
  [[31.24, 30.04], [30.9, 30.6], [30.4, 31.45]],
  [[31.24, 30.04], [31.4, 30.7], [31.8, 31.5]],
];
const CANAL: LonLat[] = [[32.3, 31.27], [32.3, 30.6], [32.55, 29.97]];

export const LIEUX: Record<string, LonLat> = {
  Tripoli: [13.18, 32.89],
  Benghazi: [20.07, 32.12],
  Gazala: [23.15, 32.15],
  "Bir Hakeim": [23.48, 31.6],
  Tobrouk: [23.96, 32.08],
  "Marsa Matruh": [27.24, 31.35],
  "El Alamein": [28.95, 30.83],
  Alexandrie: [29.92, 31.2],
  "Le Caire": [31.24, 30.04],
  Suez: [32.55, 29.97],
};

const chemin = (pts: LonLat[]) =>
  pts.map((p, i) => `${i ? "L" : "M"}${projeter(p).join(" ")}`).join(" ");

/** Chemin lissé (Catmull-Rom → Bézier) pour les flèches. */
const cheminLisse = (pts: LonLat[]) => {
  const p = pts.map(projeter);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`;
  }
  return d;
};

export type Vue = { centre: LonLat; largeur: number }; // largeur visible en degrés de longitude

export type Calque =
  | { type: "lieu"; nom: string; a: number; cote?: "d" | "g" | "h" | "b"; important?: boolean }
  | { type: "ligne"; points: LonLat[]; a: number; duree?: number; couleur?: string; epaisseur?: number; tirets?: boolean; legende?: string }
  | { type: "fleche"; points: LonLat[]; a: number; duree?: number; couleur?: string; epaisseur?: number }
  | { type: "anneau"; centre: LonLat; rayon: number; a: number; duree?: number; couleur?: string }
  | { type: "barre"; centre: LonLat; a: number; couleur?: string }
  | { type: "texte"; texte: string; position: LonLat; a: number; taille?: number; couleur?: string };

const doux = Easing.bezier(0.65, 0, 0.35, 1);

/**
 * Carte animée. `vues` : suite de cadrages {t (s), vue}, interpolés en douceur.
 * Les calques apparaissent au temps `a` (secondes depuis le début du plan).
 */
export const Carte: React.FC<{
  vues: { t: number; vue: Vue }[];
  calques: Calque[];
}> = ({ vues, calques }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  // Cadrage courant.
  let vue = vues[0].vue;
  for (let i = 0; i < vues.length - 1; i++) {
    const a = vues[i];
    const b = vues[i + 1];
    if (t >= a.t && t <= b.t) {
      const k = doux((t - a.t) / Math.max(b.t - a.t, 0.01));
      vue = {
        centre: [
          a.vue.centre[0] + (b.vue.centre[0] - a.vue.centre[0]) * k,
          a.vue.centre[1] + (b.vue.centre[1] - a.vue.centre[1]) * k,
        ],
        largeur: a.vue.largeur * Math.pow(b.vue.largeur / a.vue.largeur, k),
      };
    } else if (t > b.t) {
      vue = b.vue;
    }
  }
  const [cx, cy] = projeter(vue.centre);
  const w = vue.largeur * ECHELLE * COS;
  const h = (w * height) / width;
  const parPixel = w / width; // unités SVG par pixel écran
  const px = (n: number) => n * parPixel; // tailles constantes à l'écran

  const progression = (a: number, duree = 1.2) =>
    interpolate(t, [a, a + duree], [0, 1], { ...borne, easing: doux });
  const apparition = (a: number) => interpolate(t, [a, a + 0.4], [0, 1], borne);

  return (
    <AbsoluteFill style={{ background: mer }}>
      <svg
        width={width}
        height={height}
        viewBox={`${cx - w / 2} ${cy - h / 2} ${w} ${h}`}
        style={{ position: "absolute" }}
      >
        <defs>
          <pattern id="vagues" width={px(40)} height={px(22)} patternUnits="userSpaceOnUse">
            <path
              d={`M0 ${px(11)} q${px(10)} ${-px(6)} ${px(20)} 0 t${px(20)} 0`}
              fill="none"
              stroke={encre}
              strokeOpacity={0.12}
              strokeWidth={px(1.5)}
            />
          </pattern>
        </defs>
        {/* Mer (fond), puis la terre sous la côte. */}
        <rect x={-10000} y={-10000} width={20000} height={20000} fill="url(#vagues)" />
        <path
          d={`${chemin(COTE)} L${projeter([45, 15])[0]} ${projeter([45, 15])[1]} L${projeter([-5, 15])[0]} ${projeter([-5, 15])[1]} Z`}
          fill={terre}
          stroke={encre}
          strokeWidth={px(2.5)}
          strokeLinejoin="round"
        />
        <path d={`${chemin(MER_ROUGE)} Z`} fill={mer} stroke={encre} strokeWidth={px(2.5)} />
        <path d={chemin(NIL)} fill="none" stroke={couleurs.bleuFrance} strokeOpacity={0.6} strokeWidth={px(3)} />
        {DELTA.map((d, i) => (
          <path key={i} d={chemin(d)} fill="none" stroke={couleurs.bleuFrance} strokeOpacity={0.6} strokeWidth={px(2)} />
        ))}
        <path d={chemin(CANAL)} fill="none" stroke={couleurs.bleuFrance} strokeWidth={px(3)} strokeDasharray={`${px(8)} ${px(5)}`} />
        {/* Ombre de côte, façon gravure. */}
        <path d={chemin(COTE)} fill="none" stroke={encre} strokeOpacity={0.15} strokeWidth={px(14)} transform={`translate(0 ${-px(8)})`} />

        {calques.map((c, i) => {
          switch (c.type) {
            case "ligne": {
              const p = progression(c.a, c.duree ?? 1.2);
              const [mx, my] = projeter(c.points[Math.floor((c.points.length - 1) / 2)]);
              return (
                <g key={i}>
                  <path
                    d={chemin(c.points)}
                    pathLength={1}
                    fill="none"
                    stroke={c.couleur ?? couleurs.bleuFrance}
                    strokeWidth={px(c.epaisseur ?? 9)}
                    strokeLinecap="round"
                    strokeDasharray={`${p} 1`}
                  />
                  {c.legende ? (
                    <text
                      x={mx + px(22)}
                      y={my}
                      fontFamily={polices.etiquette}
                      fontWeight={600}
                      fontSize={px(30)}
                      fill={c.couleur ?? couleurs.bleuFrance}
                      opacity={apparition(c.a + (c.duree ?? 1.2))}
                    >
                      {c.legende}
                    </text>
                  ) : null}
                </g>
              );
            }
            case "fleche": {
              const p = progression(c.a, c.duree ?? 1.6);
              if (p <= 0) return null;
              const d = cheminLisse(c.points);
              const ep = px(c.epaisseur ?? 16);
              const couleur = c.couleur ?? couleurs.rougeFrance;
              return (
                <g key={i}>
                  <path
                    d={d}
                    pathLength={1}
                    fill="none"
                    stroke={couleur}
                    strokeWidth={ep}
                    strokeLinecap="round"
                    strokeDasharray={`${p} 1`}
                    opacity={0.9}
                  />
                  <PointeFleche d={d} p={p} taille={ep * 2.6} couleur={couleur} />
                </g>
              );
            }
            case "anneau": {
              const p = progression(c.a, c.duree ?? 1.6);
              const [x, y] = projeter(c.centre);
              const r = c.rayon * ECHELLE;
              return (
                <g key={i} opacity={0.9}>
                  <circle
                    cx={x}
                    cy={y}
                    r={r}
                    pathLength={1}
                    fill={couleurs.rougeFrance}
                    fillOpacity={0.12 * p}
                    stroke={couleurs.rougeFrance}
                    strokeWidth={px(10)}
                    strokeDasharray={`${p} 1`}
                    transform={`rotate(-90 ${x} ${y})`}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={r + px(22)}
                    fill="none"
                    stroke={couleurs.rougeFrance}
                    strokeWidth={px(3)}
                    strokeDasharray={`${px(12)} ${px(14)}`}
                    opacity={p}
                    transform={`rotate(${t * 12} ${x} ${y})`}
                  />
                </g>
              );
            }
            case "barre": {
              const [x, y] = projeter(c.centre);
              const p = apparition(c.a);
              return (
                <g key={i} opacity={p} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`}>
                  <line x1={0} y1={-px(60)} x2={0} y2={px(60)} stroke={c.couleur ?? couleurs.bleuFrance} strokeWidth={px(16)} strokeLinecap="round" />
                </g>
              );
            }
            case "texte": {
              const [x, y] = projeter(c.position);
              return (
                <text
                  key={i}
                  x={x}
                  y={y}
                  textAnchor="middle"
                  fontFamily={polices.titre}
                  fontWeight={700}
                  fontSize={px(c.taille ?? 40)}
                  letterSpacing={px(4)}
                  fill={c.couleur ?? encre}
                  opacity={apparition(c.a) * 0.85}
                >
                  {c.texte}
                </text>
              );
            }
            default:
              return null;
          }
        })}

        {/* Les lieux en dernier, pour rester lisibles au-dessus des flèches. */}
        {calques.map((c, i) => {
          if (c.type !== "lieu") return null;
          const [x, y] = projeter(LIEUX[c.nom]);
          const o = apparition(c.a);
          const cote = c.cote ?? "d";
          const dx = cote === "d" ? px(20) : cote === "g" ? -px(20) : 0;
          const dy = cote === "h" ? -px(22) : cote === "b" ? px(46) : px(11);
          const taille = px(c.important ? 40 : 30);
          return (
            <g key={`l${i}`} opacity={o}>
              <circle cx={x} cy={y} r={px(c.important ? 11 : 7)} fill={c.important ? couleurs.rougeFrance : encre} stroke={terre} strokeWidth={px(3)} />
              <text
                x={x + dx}
                y={y + dy}
                textAnchor={cote === "d" ? "start" : cote === "g" ? "end" : "middle"}
                fontFamily={c.important ? polices.titre : polices.etiquette}
                fontWeight={c.important ? 700 : 600}
                fontSize={taille}
                fill={encre}
                stroke={terre}
                strokeWidth={px(6)}
                paintOrder="stroke"
              >
                {c.nom}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Pointe de flèche posée au bout de la partie déjà tracée du chemin. */
const PointeFleche: React.FC<{ d: string; p: number; taille: number; couleur: string }> = ({
  d,
  p,
  taille,
  couleur,
}) => {
  // Calcul de la position sur le chemin sans DOM : on échantillonne la courbe.
  const pts = echantillonner(d, 200);
  const longueurs = [0];
  for (let i = 1; i < pts.length; i++) {
    longueurs.push(longueurs[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const cible = longueurs[longueurs.length - 1] * p;
  let k = longueurs.findIndex((l) => l >= cible);
  if (k < 1) k = 1;
  const [x, y] = pts[k];
  const [x0, y0] = pts[k - 1];
  const angle = (Math.atan2(y - y0, x - x0) * 180) / Math.PI;
  return (
    <path
      d={`M${taille * 0.6} 0 L${-taille * 0.4} ${-taille * 0.5} L${-taille * 0.15} 0 L${-taille * 0.4} ${taille * 0.5} Z`}
      fill={couleur}
      transform={`translate(${x} ${y}) rotate(${angle})`}
    />
  );
};

/** Échantillonne un chemin « M x y C ... » produit par cheminLisse. */
const echantillonner = (d: string, n: number): [number, number][] => {
  const nombres = d.match(/-?\d+(\.\d+)?(e-?\d+)?/g)!.map(Number);
  const depart: [number, number] = [nombres[0], nombres[1]];
  const segments: number[][] = [];
  for (let i = 2; i + 5 < nombres.length + 1; i += 6) segments.push(nombres.slice(i, i + 6));
  const pts: [number, number][] = [depart];
  let prec = depart;
  const parSegment = Math.max(2, Math.ceil(n / Math.max(segments.length, 1)));
  for (const [x1, y1, x2, y2, x3, y3] of segments) {
    for (let j = 1; j <= parSegment; j++) {
      const s = j / parSegment;
      const u = 1 - s;
      pts.push([
        u * u * u * prec[0] + 3 * u * u * s * x1 + 3 * u * s * s * x2 + s * s * s * x3,
        u * u * u * prec[1] + 3 * u * u * s * y1 + 3 * u * s * s * y2 + s * s * s * y3,
      ]);
    }
    prec = [x3, y3];
  }
  return pts;
};
