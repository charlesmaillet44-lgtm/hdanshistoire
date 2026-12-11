import React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { borne, couleurs, polices } from "../charte/theme";

/**
 * Carte de France « faite main » (image C1 de l'utilisateur, 1344 × 756) avec
 * mouvements de caméra et calques animés. Calibrage : cocherel/carte-calibrage.md.
 */
export type LonLat = [number, number];

const IMG = { src: "cocherel/C1-carte-france.png", l: 1344, h: 756 };
export const versPixels = ([lon, lat]: LonLat): [number, number] => [50 * lon + 555, -59.8 * lat + 3184];

export const LIEUX: Record<string, LonLat> = {
  Paris: [2.35, 48.86],
  "Saint-Denis": [2.36, 48.94],
  Reims: [4.03, 49.26],
  Cocherel: [1.39, 49.07],
  Évreux: [1.15, 49.02],
  Vernon: [1.48, 49.09],
  Rennes: [-1.68, 48.11],
  Dinan: [-2.05, 48.45],
  Crécy: [1.88, 50.25],
  Calais: [1.86, 50.95],
  Poitiers: [0.34, 46.58],
  "Châteauneuf-de-Randon": [3.67, 44.64],
  Londres: [-0.13, 51.51],
  Domrémy: [5.68, 48.44],
  Orléans: [1.9, 47.9],
  Bordeaux: [-0.58, 44.84],
};

/** Terres cédées à l'Angleterre au traité de Brétigny (1360), tracé simplifié. */
export const BRETIGNY: LonLat[] = [
  [-2.0, 46.9], [-0.6, 47.05], [0.6, 46.9], [1.3, 46.3], [2.1, 45.7], [2.6, 45.0], [2.9, 44.4],
  [2.6, 43.9], [1.6, 43.6], [0.7, 43.2], [-0.3, 43.05], [-1.5, 43.35], [-1.3, 44.3], [-1.2, 45.3],
  [-1.15, 45.9], [-1.6, 46.4],
];
export const CALAIS_ANGLAIS: LonLat[] = [[1.55, 50.85], [1.95, 51.02], [2.15, 50.85], [1.85, 50.7]];

/**
 * Frontières terrestres du royaume vers 1360 (tracé simplifié) : l'Escaut, la Meuse,
 * la Saône et le Rhône à l'est (les « quatre rivières »), les Pyrénées au sud.
 */
export const FRONTIERES: LonLat[][] = [
  [[3.45, 51.38], [3.72, 51.05], [3.42, 50.6], [3.52, 50.36], [3.23, 50.17], [4.2, 49.95], [4.75, 49.75], [5.1, 49.45],
    [5.38, 49.16], [5.55, 48.75], [5.62, 48.45], [5.35, 47.95], [5.4, 47.45], [5.38, 47.19], [4.95, 46.85], [4.86, 46.35],
    [4.83, 45.76], [4.86, 45.3], [4.89, 44.93], [4.8, 44.3], [4.8, 43.95], [4.63, 43.68], [4.6, 43.4]],
  [[3.05, 42.93], [2.6, 42.75], [1.9, 42.55], [1.0, 42.75], [0.2, 42.75], [-0.6, 42.85], [-1.3, 43.1], [-1.78, 43.36]],
];

export type Vue = { centre: LonLat; largeur: number }; // largeur visible en degrés de longitude

export type Calque =
  | { type: "lieu"; nom: string; a: number; cote?: "d" | "g" | "h" | "b"; important?: boolean }
  | { type: "fleche"; points: LonLat[]; a: number; duree?: number; couleur?: string; epaisseur?: number }
  | { type: "zone"; points: LonLat[]; a: number; duree?: number; disparait?: number; couleur?: string; legende?: string; position?: LonLat }
  | { type: "texte"; texte: string; position: LonLat; a: number; taille?: number; couleur?: string };

const doux = Easing.bezier(0.65, 0, 0.35, 1);
const encre = "#3B3026";

const cheminLisse = (pts: [number, number][]) => {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${p2[0]} ${p2[1]}`;
  }
  return d;
};

/** Point et direction à la fraction p d'une polyligne lissée (échantillonnée). */
const pointSur = (pts: [number, number][], p: number) => {
  const ech: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    for (let j = 0; j <= 40; j++) {
      const s = j / 40;
      const u = 1 - s;
      ech.push([
        u * u * u * p1[0] + 3 * u * u * s * c1[0] + 3 * u * s * s * c2[0] + s * s * s * p2[0],
        u * u * u * p1[1] + 3 * u * u * s * c1[1] + 3 * u * s * s * c2[1] + s * s * s * p2[1],
      ]);
    }
  }
  const L = [0];
  for (let i = 1; i < ech.length; i++) L.push(L[i - 1] + Math.hypot(ech[i][0] - ech[i - 1][0], ech[i][1] - ech[i - 1][1]));
  const cible = L[L.length - 1] * p;
  let k = L.findIndex((l) => l >= cible);
  if (k < 1) k = 1;
  const [x, y] = ech[k];
  const [x0, y0] = ech[k - 1];
  return { x, y, angle: (Math.atan2(y - y0, x - x0) * 180) / Math.PI };
};

export const CarteFrance: React.FC<{ vues: { t: number; vue: Vue }[]; calques: Calque[]; frontieres?: boolean }> = ({ vues, calques, frontieres = true }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  let vue = vues[0].vue;
  for (let i = 0; i < vues.length - 1; i++) {
    const a = vues[i];
    const b = vues[i + 1];
    if (t >= a.t && t <= b.t) {
      const k = doux((t - a.t) / Math.max(b.t - a.t, 0.01));
      vue = {
        centre: [a.vue.centre[0] + (b.vue.centre[0] - a.vue.centre[0]) * k, a.vue.centre[1] + (b.vue.centre[1] - a.vue.centre[1]) * k],
        largeur: a.vue.largeur * Math.pow(b.vue.largeur / a.vue.largeur, k),
      };
    } else if (t > b.t) {
      vue = b.vue;
    }
  }
  // Lente dérive pour que la carte ne soit jamais figée.
  const derive = 1 - 0.0025 * t;
  let w = vue.largeur * 50 * derive;
  w = Math.min(w, IMG.l);
  const h = (w * height) / width;
  let [cx, cy] = versPixels(vue.centre);
  cx = Math.max(w / 2, Math.min(IMG.l - w / 2, cx));
  cy = Math.max(h / 2, Math.min(IMG.h - h / 2, cy));
  const px = (n: number) => (n * w) / width; // taille constante à l'écran

  const progression = (a: number, duree = 1.2) => interpolate(t, [a, a + duree], [0, 1], { ...borne, easing: doux });
  const apparition = (a: number) => interpolate(t, [a, a + 0.4], [0, 1], borne);

  return (
    <AbsoluteFill style={{ background: couleurs.parchemin }}>
      <svg width={width} height={height} viewBox={`${cx - w / 2} ${cy - h / 2} ${w} ${h}`} style={{ position: "absolute" }}>
        <image href={staticFile(IMG.src)} x={0} y={0} width={IMG.l} height={IMG.h} />
        {frontieres
          ? FRONTIERES.map((f, i) => {
              const d = cheminLisse(f.map(versPixels));
              return (
                <g key={`f${i}`} opacity={interpolate(t, [0, 0.6], [0, 1], borne)}>
                  <path d={d} fill="none" stroke={couleurs.rougeFrance} strokeOpacity={0.18} strokeWidth={px(26)} strokeLinecap="round" strokeLinejoin="round" />
                  <path d={d} fill="none" stroke={couleurs.parchemin} strokeWidth={px(12)} strokeLinecap="round" strokeLinejoin="round" />
                  <path d={d} fill="none" stroke={couleurs.rougeFrance} strokeWidth={px(6)} strokeDasharray={`${px(18)} ${px(9)}`} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              );
            })
          : null}
        {calques.map((c, i) => {
          switch (c.type) {
            case "zone": {
              const o = progression(c.a, c.duree ?? 1.2) * (c.disparait !== undefined ? 1 - progression(c.disparait, 1.5) : 1);
              const pts = c.points.map(versPixels);
              const couleur = c.couleur ?? couleurs.rougeFrance;
              const pos = c.position ? versPixels(c.position) : null;
              return (
                <g key={i} opacity={o}>
                  <path d={`M${pts.map((p) => p.join(" ")).join(" L")} Z`} fill={couleur} fillOpacity={0.35} stroke={couleur} strokeWidth={px(5)} strokeDasharray={`${px(14)} ${px(8)}`} strokeLinejoin="round" />
                  {c.legende && pos ? (
                    <text x={pos[0]} y={pos[1]} textAnchor="middle" fontFamily={polices.titre} fontWeight={700} fontSize={px(38)} letterSpacing={px(3)} fill={couleurs.parchemin} stroke={couleur} strokeWidth={px(7)} paintOrder="stroke">
                      {c.legende}
                    </text>
                  ) : null}
                </g>
              );
            }
            case "fleche": {
              const p = progression(c.a, c.duree ?? 1.6);
              if (p <= 0) return null;
              const pts = c.points.map(versPixels);
              const ep = px(c.epaisseur ?? 14);
              const couleur = c.couleur ?? couleurs.rougeFrance;
              const bout = pointSur(pts, p);
              const T = ep * 2.6;
              return (
                <g key={i} opacity={0.92}>
                  <path d={cheminLisse(pts)} pathLength={1} fill="none" stroke={couleur} strokeWidth={ep} strokeLinecap="round" strokeDasharray={`${p} 1`} />
                  <path d={`M${T * 0.6} 0 L${-T * 0.4} ${-T * 0.5} L${-T * 0.15} 0 L${-T * 0.4} ${T * 0.5} Z`} fill={couleur} transform={`translate(${bout.x} ${bout.y}) rotate(${bout.angle})`} />
                </g>
              );
            }
            case "texte": {
              const [x, y] = versPixels(c.position);
              return (
                <text key={i} x={x} y={y} textAnchor="middle" fontFamily={polices.titre} fontWeight={700} fontSize={px(c.taille ?? 44)} letterSpacing={px(4)} fill={c.couleur ?? encre} stroke={couleurs.parchemin} strokeWidth={px(6)} paintOrder="stroke" opacity={apparition(c.a)}>
                  {c.texte}
                </text>
              );
            }
            default:
              return null;
          }
        })}
        {calques.map((c, i) => {
          if (c.type !== "lieu") return null;
          const [x, y] = versPixels(LIEUX[c.nom]);
          const o = apparition(c.a);
          const cote = c.cote ?? "d";
          const dx = cote === "d" ? px(22) : cote === "g" ? -px(22) : 0;
          const dy = cote === "h" ? -px(24) : cote === "b" ? px(50) : px(12);
          return (
            <g key={`l${i}`} opacity={o}>
              <circle cx={x} cy={y} r={px(c.important ? 13 : 8) * (0.6 + 0.4 * o)} fill={c.important ? couleurs.rougeFrance : encre} stroke={couleurs.parchemin} strokeWidth={px(3)} />
              <text x={x + dx} y={y + dy} textAnchor={cote === "d" ? "start" : cote === "g" ? "end" : "middle"} fontFamily={c.important ? polices.titre : polices.etiquette} fontWeight={c.important ? 700 : 600} fontSize={px(c.important ? 44 : 34)} fill={encre} stroke={couleurs.parchemin} strokeWidth={px(7)} paintOrder="stroke">
                {c.nom}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
