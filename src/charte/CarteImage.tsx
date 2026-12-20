import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Cadre } from "./Plans";
import { borne, couleurs, polices } from "./theme";

/**
 * Carte dessinée (image générée) avec des repères posés par-dessus.
 * Les positions sont en pourcentage de l'image : [x, y], de 0 à 100.
 * L'image et les repères bougent ensemble (zoom lent de `de` à `a`).
 */
export type Point = [number, number];
export type ElementCarte =
  | { type: "lieu"; nom: string; pos: Point; a: number; cote?: "d" | "g" | "h" | "b"; important?: boolean }
  | { type: "texte"; texte: string; pos: Point; a: number; taille?: number; couleur?: string; contour?: string }
  | {
      type: "ligne";
      points: Point[];
      a: number;
      duree?: number;
      couleur?: string;
      epaisseur?: number;
      tirets?: boolean;
      fleche?: boolean;
      legende?: { texte: string; pos: Point };
    };

const douce = Easing.bezier(0.45, 0, 0.55, 1);
const X = (p: Point) => p[0] * 19.2;
const Y = (p: Point) => p[1] * 10.8;

const transformer = (c: Cadre) => {
  const x = c.x ?? 0.5;
  const y = c.y ?? 0.5;
  const marge = (c.zoom - 1) / 2;
  const dx = Math.max(-marge, Math.min(marge, (0.5 - x) * c.zoom));
  const dy = Math.max(-marge, Math.min(marge, (0.5 - y) * c.zoom));
  return { zoom: c.zoom, dx: dx * 100, dy: dy * 100 };
};

const halo = (couleur: string): React.CSSProperties => ({
  paintOrder: "stroke",
  stroke: couleur,
  strokeWidth: 10,
  strokeLinejoin: "round",
});

export const CarteImage: React.FC<{
  src: string;
  duree: number;
  elements: ElementCarte[];
  de?: Cadre;
  a?: Cadre;
  assombrir?: number;
}> = ({ src, duree, elements, de = { zoom: 1.02 }, a = { zoom: 1.08 }, assombrir = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const k = interpolate(frame, [0, duree * fps], [0, 1], { ...borne, easing: douce });
  const A = transformer(de);
  const B = transformer(a);
  const zoom = A.zoom + (B.zoom - A.zoom) * k;
  const dx = A.dx + (B.dx - A.dx) * k;
  const dy = A.dy + (B.dy - A.dy) * k;
  const apparition = (d: number, l = 0.5) => interpolate(t, [d, d + l], [0, 1], { ...borne, easing: douce });

  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <AbsoluteFill style={{ translate: `${dx}% ${dy}%`, scale: String(zoom) }}>
        <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        {assombrir ? <AbsoluteFill style={{ background: couleurs.cendre, opacity: assombrir }} /> : null}
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {elements.map((e, i) => {
            if (e.type === "ligne") {
              const d = e.duree ?? 1.5;
              const avance = interpolate(t, [e.a, e.a + d], [0, 1], { ...borne, easing: douce });
              if (avance <= 0) return null;
              const chemin = e.points.map((p, j) => `${j ? "L" : "M"}${X(p)},${Y(p)}`).join(" ");
              const couleur = e.couleur ?? couleurs.rougeFrance;
              const ep = e.epaisseur ?? 9;
              const [p1, p2] = e.points.slice(-2);
              const angle = (Math.atan2(Y(p2) - Y(p1), X(p2) - X(p1)) * 180) / Math.PI;
              const tete = interpolate(avance, [0.9, 1], [0, 1], borne);
              return (
                <g key={i}>
                  {e.tirets ? (
                    <path d={chemin} fill="none" stroke={couleur} strokeWidth={ep} strokeDasharray={`${ep * 2} ${ep * 1.6}`} strokeLinecap="round" strokeLinejoin="round" opacity={avance} />
                  ) : (
                    <path d={chemin} fill="none" stroke={couleur} strokeWidth={ep} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - avance} opacity={0.92} />
                  )}
                  {e.fleche ? (
                    <polygon
                      points={`0,0 ${-ep * 3.2},${-ep * 2.2} ${-ep * 3.2},${ep * 2.2}`}
                      fill={couleur}
                      opacity={tete}
                      transform={`translate(${X(p2)},${Y(p2)}) rotate(${angle})`}
                    />
                  ) : null}
                  {e.legende ? (
                    <text
                      x={X(e.legende.pos)}
                      y={Y(e.legende.pos)}
                      textAnchor="middle"
                      fontFamily={polices.etiquette}
                      fontWeight={600}
                      fontSize={34}
                      letterSpacing={3}
                      fill={couleur}
                      opacity={apparition(e.a + d * 0.6)}
                      style={halo(couleurs.parchemin)}
                    >
                      {e.legende.texte}
                    </text>
                  ) : null}
                </g>
              );
            }
            if (e.type === "texte") {
              const o = apparition(e.a, 0.7);
              return (
                <text
                  key={i}
                  x={X(e.pos)}
                  y={Y(e.pos)}
                  textAnchor="middle"
                  fontFamily={polices.titre}
                  fontWeight={700}
                  fontSize={e.taille ?? 40}
                  letterSpacing={6}
                  fill={e.couleur ?? couleurs.cendre}
                  opacity={e.contour ? o : o * 0.85}
                  // Contour sombre (sous le remplissage) et ombre portée : lisible sur un fond clair.
                  stroke={e.contour}
                  strokeWidth={e.contour ? (e.taille ?? 40) * 0.12 : undefined}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  style={e.contour ? { filter: `drop-shadow(0 4px 10px rgba(0,0,0,0.75))` } : halo("rgba(232,220,192,0.8)")}
                >
                  {e.texte}
                </text>
              );
            }
            // Lieu : point + nom.
            const o = apparition(e.a, 0.4);
            const cote = e.cote ?? "d";
            const r = e.important ? 13 : 9;
            const lx = X(e.pos) + (cote === "d" ? 24 : cote === "g" ? -24 : 0);
            const ly = Y(e.pos) + (cote === "h" ? -26 : cote === "b" ? 46 : 12);
            const pulsation = e.important ? (t - e.a) % 1.6 : -1;
            return (
              <g key={i} opacity={o}>
                {pulsation >= 0 ? (
                  <circle cx={X(e.pos)} cy={Y(e.pos)} r={r + pulsation * 28} fill="none" stroke={couleurs.braise} strokeWidth={4} opacity={1 - pulsation / 1.6} />
                ) : null}
                <circle cx={X(e.pos)} cy={Y(e.pos)} r={r} fill={e.important ? couleurs.braise : couleurs.cendre} stroke={couleurs.parchemin} strokeWidth={4} />
                <text
                  x={lx}
                  y={ly}
                  textAnchor={cote === "d" ? "start" : cote === "g" ? "end" : "middle"}
                  fontFamily={polices.etiquette}
                  fontWeight={600}
                  fontSize={e.important ? 42 : 34}
                  letterSpacing={2}
                  fill={couleurs.cendre}
                  style={halo(couleurs.parchemin)}
                >
                  {e.nom}
                </text>
              </g>
            );
          })}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
