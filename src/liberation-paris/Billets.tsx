import React from "react";
import { AbsoluteFill } from "remotion";
import { PlanImage } from "../charte/Plans";
import { chargerPolices, polices } from "../charte/theme";

chargerPolices();

type Point = [number, number];

/**
 * Matrice CSS affine qui envoie le rectangle (0,0)-(w,h) sur le parallélogramme
 * défini par trois coins : haut-gauche, haut-droite, bas-gauche.
 * (Une vraie perspective déformait le texte ; les billets sont presque à plat.)
 */
const versParallelogramme = (w: number, h: number, q: Point[]): string => {
  const [[x0, y0], [x1, y1], , [x3, y3]] = q;
  return `matrix(${(x1 - x0) / w},${(y1 - y0) / w},${(x3 - x0) / h},${(y3 - y0) / h},${x0},${y0})`;
};

// Coins des billets, en pixels de l'image d'origine (1344 × 756).
const ECHELLE = 1920 / 1344;
const BILLET_MAIN: Point[] = [[548, 173], [980, 102], [1047, 327], [615, 398]];
const BILLET_LIASSE: Point[] = [[148, 520], [532, 380], [655, 492], [230, 648]];

const L = 1000;
const H = 500;
const ENCRE = "#3F5B55";

/** Marquage imprimé d'un billet allié de 1944 : petit drapeau tricolore et mot « FRANCE ». */
const Marquage: React.FC<{ coins: Point[] }> = ({ coins }) => {
  const q = coins.map(([x, y]) => [x * ECHELLE, y * ECHELLE] as Point);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: L,
        height: H,
        transformOrigin: "0 0",
        transform: versParallelogramme(L, H, q),
        mixBlendMode: "multiply",
        opacity: 0.9,
      }}
    >
      {/* Drapeau, dans la zone claire sous la rosace de droite. */}
      <div
        style={{
          position: "absolute",
          left: 655,
          top: 300,
          width: 105,
          height: 72,
          display: "flex",
          border: `3px solid ${ENCRE}`,
        }}
      >
        <div style={{ flex: 1, background: "#4A6A92" }} />
        <div style={{ flex: 1, background: "#F2EEE2" }} />
        <div style={{ flex: 1, background: "#B0433A" }} />
      </div>
      {/* « FRANCE », gravé sous le bord supérieur. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          width: L,
          top: 92,
          textAlign: "center",
          fontFamily: polices.titre,
          fontWeight: 700,
          fontSize: 58,
          letterSpacing: 14,
          color: ENCRE,
        }}
      >
        FRANCE
      </div>
    </div>
  );
};

/** D5 : les billets imprimés par les Alliés, avec leur marquage « FRANCE ». */
export const PlanBillets: React.FC<{ duree: number }> = ({ duree }) => (
  <PlanImage
    src="liberation-paris/scenes/D5-billets.jpg"
    duree={duree}
    de={{ zoom: 1.05, x: 0.55, y: 0.45 }}
    a={{ zoom: 1.25, x: 0.58, y: 0.35 }}
  >
    <AbsoluteFill>
      <Marquage coins={BILLET_LIASSE} />
      <Marquage coins={BILLET_MAIN} />
    </AbsoluteFill>
  </PlanImage>
);

export const TestBillets: React.FC = () => <PlanBillets duree={8} />;
