import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import { borne } from "./theme";

/**
 * Une piste de musique placée sur la vidéo, avec fondus et « ducking » :
 * le volume baisse automatiquement pendant que la voix parle.
 */
export type Piste = {
  nom: string;
  src: string;
  debut: number; // s, temps de la vidéo
  fin: number; // s, temps de la vidéo
  depuis?: number; // s, point de départ dans le morceau
  fonduEntree?: number;
  fonduSortie?: number;
  /** Volume (linéaire) sous la voix et sans voix, calculés d'après le niveau du morceau. */
  sousVoix: number;
  seule: number;
  /** Facteur de volume en plus (t en s depuis le début de la piste), pour compenser un passage plus faible du morceau. */
  correction?: (t: number) => number;
  /** Passages (temps vidéo) où la musique est encore baissée : facteur linéaire, rampes de 0,5 s. */
  creux?: { de: number; a: number; facteur: number }[];
};

/** Volume linéaire à partir d'un niveau en LUFS du morceau et d'un niveau cible. */
export const gain = (lufsMorceau: number, cible: number) => Math.pow(10, (cible - lufsMorceau) / 20);

export const Musique: React.FC<{
  pistes: Piste[];
  /** Renvoie 0..1 : la voix parle-t-elle au temps t (s, vidéo) ? */
  parole: (t: number) => number;
}> = ({ pistes, parole }) => {
  const { fps } = useVideoConfig();
  return (
    <>
      {pistes.map((p) => {
        const duree = p.fin - p.debut;
        const fe = p.fonduEntree ?? 2;
        const fs = p.fonduSortie ?? 3;
        return (
          <Sequence key={p.nom} name={`Musique : ${p.nom}`} from={Math.round(p.debut * fps)} durationInFrames={Math.round(duree * fps)}>
            <Audio
              src={staticFile(p.src)}
              trimBefore={Math.round((p.depuis ?? 0) * fps)}
              volume={(f) => {
                const t = f / fps;
                const enveloppe =
                  interpolate(t, [0, fe], [0, 1], borne) * interpolate(t, [duree - fs, duree], [1, 0], borne);
                const v = parole(p.debut + t);
                const creux = (p.creux ?? []).reduce(
                  (k, c) => k * interpolate(p.debut + t, [c.de - 0.5, c.de, c.a, c.a + 0.5], [1, c.facteur, c.facteur, 1], borne),
                  1,
                );
                return enveloppe * creux * (p.correction?.(t) ?? 1) * (p.seule + (p.sousVoix - p.seule) * v);
              }}
            />
          </Sequence>
        );
      })}
    </>
  );
};

/**
 * Détecteur de parole lissé à partir des mots horodatés (temps vidéo) :
 * 1 pendant la parole, retombe en ~0,8 s dans les silences.
 */
export const creerParole = (mots: { debut: number; fin: number }[]) => {
  const parle = (t: number) => mots.some((m) => t >= m.debut - 0.15 && t <= m.fin + 0.5);
  return (t: number) => {
    // Moyenne sur une fenêtre de ±0,4 s pour éviter les à-coups.
    let s = 0;
    const n = 9;
    for (let i = 0; i < n; i++) s += parle(t + (i - (n - 1) / 2) * 0.1) ? 1 : 0;
    return s / n;
  };
};
