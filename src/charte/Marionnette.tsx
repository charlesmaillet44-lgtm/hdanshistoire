import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { borne } from "./theme";

/**
 * Marionnette « buste » à partir d'une planche d'expressions alignées.
 *
 * - `expression(t)` : nom de l'image de base selon le temps (secondes).
 *   Un changement d'expression se fait en fondu de `fondu` secondes, jamais en coupe sèche.
 * - Les yeux fermés (clignements automatiques et `yeuxFermes(t)`) ne remplacent pas
 *   le visage : on pose le calque `paupieres-<base>.png` (outils/paupieres.py)
 *   sur l'expression en cours, pour que le visage ne « saute » pas.
 * - Respiration : variation d'échelle d'environ 0,6 %.
 */
export const MarionnetteBuste: React.FC<{
  dossier: string;
  expression: (t: number) => string;
  yeuxFermes?: (t: number) => boolean;
  clignements?: boolean;
  fondu?: number;
  /** Format des images d'expression (largeur / hauteur). */
  ratio?: number;
  style?: React.CSSProperties;
}> = ({
  dossier,
  expression,
  yeuxFermes = () => false,
  clignements = true,
  fondu = 0.35,
  ratio = 344 / 384,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Expression actuelle et précédente, pour le fondu enchaîné.
  const actuelle = expression(t);
  let precedente = actuelle;
  let depuis = Infinity; // secondes écoulées depuis le dernier changement
  const pas = 1 / fps;
  for (let k = 1; k * pas <= fondu; k++) {
    const avant = expression(t - k * pas);
    if (avant !== actuelle) {
      precedente = avant;
      depuis = (k - 1) * pas;
      break;
    }
  }
  const opaciteActuelle =
    depuis === Infinity ? 1 : interpolate(depuis, [0, fondu], [0, 1], borne);

  // Paupières : 0 = ouvertes, 1 = fermées. Les yeux tenus fermés se ferment
  // et se rouvrent progressivement, en environ 0,2 s (moyenne sur 5 instants).
  const echantillons = [0, 0.05, 0.1, 0.15, 0.2];
  let paupieres =
    echantillons.reduce((s, d) => s + (yeuxFermes(t - d) ? 1 : 0), 0) /
    echantillons.length;

  if (clignements && paupieres === 0) {
    // Clignement : tous les 3 à 6 s, 0,15 s.
    let instant = 1.2;
    let i = 0;
    while (instant < t + 1) {
      if (t >= instant && t < instant + 0.15) {
        paupieres = 1;
        break;
      }
      instant += 3 + random(`clignement-${i}`) * 3;
      i++;
    }
  }

  const respiration = 1 + Math.sin((t / 3.6) * Math.PI * 2) * 0.006;

  const couche = (nom: string, opacite: number) => (
    <AbsoluteFill style={{ opacity: opacite }}>
      <Img src={staticFile(`${dossier}/${nom}.png`)} style={{ width: "100%" }} />
      {paupieres > 0 ? (
        <Img
          src={staticFile(`${dossier}/paupieres-${nom}.png`)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            opacity: paupieres,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );

  return (
    <div
      style={{
        position: "absolute",
        aspectRatio: String(ratio),
        transformOrigin: "50% 100%",
        scale: String(respiration),
        ...style,
      }}
    >
      {opaciteActuelle < 1 ? couche(precedente, 1) : null}
      {couche(actuelle, opaciteActuelle)}
    </div>
  );
};
