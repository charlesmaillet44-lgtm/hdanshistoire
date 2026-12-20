import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Vignettage } from "../charte/Ambiance";
import { creerReperes } from "../charte/reperes";
import { Cartouche } from "../charte/Textes";
import { borne, chargerPolices, couleurs } from "../charte/theme";
import { Brouillard, Carre, CarteImage, Fleche, Lieu, prusse, Pt, Surligne, Unite, useT } from "./CarteImage";
import { mots } from "./mots";

chargerPolices();

const dossier = "auerstaedt";

// Repères dans la voix (secondes absolues), dans l'ordre du texte.
const { repere, fin } = creerReperes(mots);
const R = {
  aube: repere("Le 14 octobre"),
  franchissent: repere("franchissent"),
  pont: repere("sur un pont"),
  grimpe: repere("puis grimpe"),
  derriere: repere("Derrière eux"),
  reculent: repere("ils reculent"),
  devant: repere("Devant eux"),
  ouest: repere("vers l'ouest"),
  hauteurs: repere("vers les hauteurs"),
  tete: repere("En tête"),
  gudin: repere("Gudin"),
  soudain: repere("Soudain"),
  milliers: repere("des milliers"),
  general: repere("le général"),
  former: repere("fait former"),
  carres: repere("les carrés"),
  unCarre: repere("Un carré"),
  mur: repere("un mur"),
  finMur: fin("un mur de baïonnette"),
};
const T0 = R.aube - 0.5;
export const DUREE_TEST = R.finMur + 0.5 - T0;
/** Temps relatif au début du test. */
const r = (t: number) => t - T0;
const tC1 = r(R.grimpe) - 0.3; // passage de la carte régionale au plateau

// --- Carte régionale C2 ---
const C2 = {
  iena: [0.45, 0.83] as Pt,
  weimar: [0.15, 0.43] as Pt,
  apolda: [0.355, 0.4] as Pt,
  naumburg: [0.85, 0.2] as Pt,
  kosen: [0.758, 0.288] as Pt,
  plateau: [0.5, 0.13] as Pt,
};

const SceneC2: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <CarteImage
        src={`${dossier}/C2-carte-region.jpg`}
        filtre="saturate(0.85) brightness(0.97)"
        camera={[
          { t: 0, zoom: 1.04, x: 0.5, y: 0.5 },
          { t: 2.5, zoom: 1.1, x: 0.55, y: 0.45 },
          { t: r(R.franchissent), zoom: 1.9, x: 0.74, y: 0.27 },
          { t: r(R.grimpe), zoom: 2.1, x: 0.68, y: 0.24 },
          { t: r(R.grimpe) + 1.2, zoom: 2.8, x: 0.56, y: 0.16 },
        ]}
      >
        {(z) => (
          <>
            {/* Rappel : l'armée prussienne remonte vers le nord, droit sur la route de Davout. */}
            <Fleche z={z} a={1.2} duree={3.5} couleur={prusse} epaisseur={16} points={[[0.18, 0.36], [0.3, 0.27], [0.42, 0.17]]} />
            <Fleche
              z={z}
              a={r(R.franchissent) - 0.2}
              duree={r(R.grimpe) - r(R.franchissent) + 0.6}
              couleur={couleurs.bleuFrance}
              epaisseur={16}
              points={[[0.95, 0.34], [0.84, 0.31], C2.kosen, [0.7, 0.3], [0.62, 0.22], [0.55, 0.15]]}
            />
            <Lieu z={z} nom="IÉNA" pos={C2.iena} a={0.4} ancre="start" dx={22} dy={12} />
            <Lieu z={z} nom="WEIMAR" pos={C2.weimar} a={0.6} />
            <Lieu z={z} nom="APOLDA" pos={C2.apolda} a={0.8} />
            <Lieu z={z} nom="NAUMBURG" pos={C2.naumburg} a={1.0} dy={-30} />
            <Lieu z={z} nom="PONT DE KÖSEN" pos={C2.kosen} a={r(R.pont)} dy={48} taille={30} />
            <Lieu z={z} nom="PLATEAU D'AUERSTAEDT" pos={C2.plateau} a={r(R.franchissent)} point={false} taille={30} />
          </>
        )}
      </CarteImage>
      <Brouillard force={interpolate(t, [0, 3], [0.35, 0.5], borne)} />
    </AbsoluteFill>
  );
};

// --- Plateau C1 ---
const C1 = {
  pont: [0.833, 0.681] as Pt,
  kosen: [0.885, 0.74] as Pt,
  hassenhausen: [0.585, 0.5] as Pt,
  eckartsberga: [0.095, 0.29] as Pt,
  spielberg: [0.6, 0.25] as Pt,
  poppel: [0.44, 0.16] as Pt,
};
const SAALE: Pt[] = [
  [0.948, 0.0], [0.929, 0.1], [0.882, 0.2], [0.872, 0.3], [0.904, 0.4], [0.905, 0.5], [0.856, 0.6], [0.84, 0.66], [0.829, 0.72], [0.789, 0.8], [0.765, 0.88], [0.752, 0.95], [0.759, 1.0],
];
const CARRES: Pt[] = [
  [0.47, 0.38],
  [0.455, 0.52],
  [0.475, 0.66],
];

const SceneC1: React.FC = () => {
  const t = useT() + tC1; // temps relatif au test
  const a = (x: number) => x - tC1; // temps dans la scène
  const brume = interpolate(t, [r(R.soudain) - 1, r(R.soudain) + 1.5], [0.5, 0.75], borne);
  return (
    <AbsoluteFill>
      <CarteImage
        src={`${dossier}/C1-carte-plateau.jpg`}
        filtre="saturate(0.85) brightness(0.97)"
        camera={[
          { t: 0, zoom: 1.7, x: 0.8, y: 0.62 },
          { t: a(r(R.reculent)), zoom: 1.75, x: 0.8, y: 0.64 },
          { t: a(r(R.devant)) + 1.5, zoom: 1.08, x: 0.5, y: 0.5 },
          { t: a(r(R.tete)), zoom: 1.1, x: 0.5, y: 0.5 },
          { t: a(r(R.gudin)) + 1.2, zoom: 1.4, x: 0.6, y: 0.52 },
          { t: a(r(R.soudain)) + 0.2, zoom: 1.4, x: 0.6, y: 0.52 },
          { t: a(r(R.milliers)) + 1, zoom: 1.35, x: 0.42, y: 0.52 },
          { t: a(r(R.carres)), zoom: 1.4, x: 0.44, y: 0.52 },
          { t: a(r(R.mur)) + 0.6, zoom: 2.1, x: 0.455, y: 0.52 },
        ]}
      >
        {(z) => (
          <>
            <Surligne z={z} points={SAALE} a={a(r(R.derriere)) + 0.3} fin={a(r(R.devant))} />
            {/* Montée depuis le pont vers le plateau. */}
            <Fleche z={z} a={0.2} duree={2} points={[[0.86, 0.72], C1.pont, [0.77, 0.62], [0.71, 0.56]]} disparait={a(r(R.tete))} />
            {/* Le regard vers l'ouest : le plateau monte vers Eckartsberga. */}
            <Fleche z={z} a={a(r(R.ouest))} duree={1.8} epaisseur={9} couleur="#5A4A3A" points={[[0.5, 0.44], [0.32, 0.37], [0.15, 0.31]]} disparait={a(r(R.tete))} />
            <Lieu z={z} nom="SAALE" pos={[0.905, 0.42]} a={a(r(R.derriere)) + 0.3} point={false} taille={30} couleur={couleurs.bleuFrance} />
            <Lieu z={z} nom="KÖSEN" pos={C1.kosen} a={0.4} dy={50} />
            <Lieu z={z} nom="HASSENHAUSEN" pos={C1.hassenhausen} a={a(r(R.devant))} dy={-120} />
            <Lieu z={z} nom="ECKARTSBERGA" pos={C1.eckartsberga} a={a(r(R.hauteurs))} dy={-70} ancre="start" dx={-40} />
            {/* Gudin traverse Hassenhausen. */}
            <Unite z={z} camp="fr" nom="GUDIN" de={[0.74, 0.58]} a={[0.5, 0.52]} t0={a(r(R.tete)) + 0.3} t1={a(r(R.soudain)) + 1} apparait={a(r(R.tete))} disparait={a(r(R.carres)) - 0.1} />
            {/* La cavalerie prussienne surgit de la brume. */}
            <Unite z={z} camp="pr" cavalerie de={[0.16, 0.37]} a={[0.27, 0.39]} t0={a(r(R.soudain)) + 0.3} t1={a(r(R.former))} apparait={a(r(R.soudain)) + 0.3} />
            <Unite z={z} camp="pr" cavalerie nom="BLÜCHER" de={[0.14, 0.53]} a={[0.25, 0.53]} t0={a(r(R.soudain)) + 0.5} t1={a(r(R.former))} apparait={a(r(R.milliers))} />
            <Unite z={z} camp="pr" cavalerie de={[0.16, 0.68]} a={[0.27, 0.66]} t0={a(r(R.soudain)) + 0.7} t1={a(r(R.former))} apparait={a(r(R.milliers)) + 0.4} />
            <Fleche z={z} a={a(r(R.general)) + 0.3} duree={2.2} couleur={prusse} points={[[0.31, 0.39], [0.38, 0.39], [0.43, 0.385]]} />
            <Fleche z={z} a={a(r(R.general)) + 0.5} duree={2.2} couleur={prusse} points={[[0.29, 0.53], [0.36, 0.53], [0.42, 0.52]]} />
            <Fleche z={z} a={a(r(R.general)) + 0.7} duree={2.2} couleur={prusse} points={[[0.31, 0.66], [0.38, 0.66], [0.44, 0.66]]} />
            {CARRES.map((p, i) => (
              <Carre key={i} z={z} pos={p} apparait={a(r(R.carres)) + i * 0.25} baionnettes={a(r(R.mur))} taille={i === 1 ? 40 : 34} />
            ))}
          </>
        )}
      </CarteImage>
      <Brouillard force={brume} ouest={0.85} />
    </AbsoluteFill>
  );
};

export const AuerstaedtTest: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const s = (x: number) => Math.round(x * fps);
  const fondu = 0.8;
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <Sequence name="C2 région" durationInFrames={s(tC1 + fondu)}>
        <SceneC2 />
      </Sequence>
      <Sequence name="C1 plateau" from={s(tC1)}>
        <AbsoluteFill style={{ opacity: interpolate(frame, [s(tC1), s(tC1 + fondu)], [0, 1], borne) }}>
          <SceneC1 />
        </AbsoluteFill>
      </Sequence>
      <Sequence name="Cartouche" from={s(0.3)} durationInFrames={s(3.6)}>
        <Cartouche texte="14 OCTOBRE 1806 — L'AUBE" duree={3.6} />
      </Sequence>
      <Vignettage />
      <Grain />
      <AbsoluteFill
        style={{
          background: couleurs.cendre,
          opacity: interpolate(frame, [0, s(0.5), durationInFrames - s(0.5), durationInFrames], [1, 0, 0, 1], borne),
        }}
      />
      <Audio src={staticFile(`${dossier}/voix.wav`)} trimBefore={s(T0)} />
    </AbsoluteFill>
  );
};
