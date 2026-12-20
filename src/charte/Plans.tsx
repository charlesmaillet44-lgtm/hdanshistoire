import React from "react";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { borne, couleurs } from "./theme";

const douce = Easing.bezier(0.45, 0, 0.55, 1);

/** Cadrage : zoom (1 = image entière) et centre visé, en fractions de l'image (0..1). */
export type Cadre = { zoom: number; x?: number; y?: number };

const transformer = (c: Cadre) => {
  const x = c.x ?? 0.5;
  const y = c.y ?? 0.5;
  // Décalage maximal possible sans faire apparaître les bords.
  const marge = (c.zoom - 1) / 2;
  const dx = Math.max(-marge, Math.min(marge, (0.5 - x) * c.zoom));
  const dy = Math.max(-marge, Math.min(marge, (0.5 - y) * c.zoom));
  return { zoom: c.zoom, dx: dx * 100, dy: dy * 100 };
};

/** Image fixe avec mouvement de caméra lent (« Ken Burns ») entre deux cadrages. */
export const PlanImage: React.FC<{
  src: string;
  duree: number;
  de?: Cadre;
  a?: Cadre;
  assombrir?: number;
  flou?: number;
  filtre?: string;
  /** Calques posés sur l'image, qui suivent le même mouvement de caméra. */
  children?: React.ReactNode;
}> = ({ src, duree, de = { zoom: 1.05 }, a = { zoom: 1.15 }, assombrir = 0, flou = 0, filtre, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = interpolate(frame, [0, duree * fps], [0, 1], { ...borne, easing: douce });
  const A = transformer(de);
  const B = transformer(a);
  const zoom = A.zoom + (B.zoom - A.zoom) * k;
  const dx = A.dx + (B.dx - A.dx) * k;
  const dy = A.dy + (B.dy - A.dy) * k;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <AbsoluteFill style={{ translate: `${dx}% ${dy}%`, scale: String(zoom) }}>
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: [flou ? `blur(${flou}px)` : "", filtre ?? ""].join(" ").trim() || undefined,
          }}
        />
        {children}
      </AbsoluteFill>
      {assombrir ? <AbsoluteFill style={{ background: couleurs.cendre, opacity: assombrir }} /> : null}
    </AbsoluteFill>
  );
};

/** Clip Veo plein cadre, ralenti si besoin pour couvrir la durée du plan. */
export const PlanClip: React.FC<{
  src: string;
  duree: number;
  dureeClip?: number;
  volume?: number;
  zoom?: number;
  /** Vitesse imposée (0,75 = ralenti) ; sinon calculée pour couvrir le plan. */
  vitesseFixe?: number;
  /** Secondes du clip à sauter au début (la vitesse reste calculée sur tout le clip). */
  debut?: number;
  /** Point de départ dans le clip (s), pour sauter un défaut au début : la vitesse est calculée sur la partie gardée. */
  depuis?: number;
}> = ({ src, duree, dureeClip = 7.9, volume = 0, zoom = 1.02, vitesseFixe, debut = 0, depuis }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const saut = depuis ?? debut;
  // Ralentir jusqu'à 0,6× au maximum ; au-delà, le clip se fige sur sa dernière image.
  const vitesse = vitesseFixe ?? Math.min(1, Math.max(0.6, (dureeClip - (depuis ?? 0)) / duree));
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <Video
        src={staticFile(src)}
        trimBefore={saut ? Math.round(saut * fps) : undefined}
        playbackRate={vitesse}
        volume={volume}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: String(interpolate(frame, [0, duree * fps], [zoom, zoom + 0.04], borne)),
        }}
      />
    </AbsoluteFill>
  );
};

/** Calque détouré ou image qui traverse l'écran (avions, par exemple). */
export const Traversee: React.FC<{
  src: string;
  duree: number;
  de: [number, number];
  a: [number, number];
  largeur: number;
  echelleDe?: number;
  echelleA?: number;
  melange?: React.CSSProperties["mixBlendMode"];
}> = ({ src, duree, de, a, largeur, echelleDe = 1, echelleA = 1, melange }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = interpolate(frame, [0, duree * fps], [0, 1], {
    ...borne,
    easing: Easing.bezier(0.4, 0, 0.8, 1),
  });
  return (
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        width: largeur,
        left: de[0] + (a[0] - de[0]) * k,
        top: de[1] + (a[1] - de[1]) * k,
        scale: String(echelleDe + (echelleA - echelleDe) * k),
        mixBlendMode: melange,
      }}
    />
  );
};

/** Secousse de caméra courte (explosions). */
export const useSecousse = (debuts: number[], force = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  let x = 0;
  let y = 0;
  for (const d of debuts) {
    const e = t - d;
    if (e >= 0 && e < 0.6) {
      const amort = Math.exp(-e * 7) * force;
      x += Math.sin(e * 70) * amort;
      y += Math.cos(e * 55) * amort * 0.7;
    }
  }
  return `${x}px ${y}px`;
};
