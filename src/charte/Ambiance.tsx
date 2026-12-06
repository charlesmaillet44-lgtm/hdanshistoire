import React from "react";
import {
  AbsoluteFill,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/** Grain de pellicule, présent sur toute la vidéo (signature de la chaîne). */
export const Grain: React.FC<{ opacite?: number }> = ({ opacite = 0.07 }) => {
  const frame = useCurrentFrame();
  // Le motif change 12 fois par seconde, comme un vrai grain de film.
  const graine = Math.floor(frame / 2);
  return (
    <AbsoluteFill style={{ opacity: opacite, mixBlendMode: "overlay" }}>
      <svg width="100%" height="100%">
        <filter id={`grain-${graine}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves={2}
            seed={graine}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${graine})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Coins assombris d'environ 25 %. */
export const Vignettage: React.FC<{ force?: number }> = ({ force = 0.45 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at center, rgba(28,26,23,0) 55%, rgba(28,26,23,${force}) 100%)`,
    }}
  />
);

/** Particules de poussière ou de sable qui dérivent lentement. */
export const Poussiere: React.FC<{
  nombre?: number;
  couleur?: string;
  vent?: number;
}> = ({ nombre = 45, couleur = "rgba(232,220,192,0.55)", vent = 1 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {new Array(nombre).fill(0).map((_, i) => {
        const vitesse = 0.4 + random(`v${i}`) * 1.2;
        const taille = 1.5 + random(`t${i}`) * 3.5;
        const x =
          (random(`x${i}`) * width + frame * vitesse * vent * 1.6) %
          (width + 40);
        const y =
          random(`y${i}`) * height +
          Math.sin(frame / (20 + random(`o${i}`) * 30) + i) * 12;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x - 20,
              top: y,
              width: taille,
              height: taille,
              borderRadius: "50%",
              background: couleur,
              filter: "blur(0.6px)",
              opacity: 0.4 + random(`a${i}`) * 0.6,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
