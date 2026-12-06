import React from "react";
import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Grain, Poussiere, Vignettage } from "../charte/Ambiance";
import { MarionnetteBuste } from "../charte/Marionnette";
import { Cartouche, Compteur, NomPersonnage, PhraseOr } from "../charte/Textes";
import { borne, chargerPolices, couleurs } from "../charte/theme";
import { mots } from "./mots";

chargerPolices();

const dossier = "bir-hakeim";
const douce = Easing.bezier(0.45, 0, 0.55, 1);

// Découpage calé sur la voix (temps en secondes, issus de whisperX).
const T = {
  clipFin: 9.1, // « Bir Hakeim » puis « 3 700 »
  encercles: 10.44, // « encerclés »
  soldats: 13.38, // « Depuis deux semaines »
  koenig: 20.36, // « Alors, depuis Londres »
  message: 22.36, // « un message arrive »
  nom: 23.44, // « général Pierre Koenig »
  phrase: 25.6, // juste avant « Sachez »
  regarde: 28.97,
  orgueil: 30.9,
  fin: 35,
};

/** Décor du fort en image fixe, avec un lent mouvement de caméra. */
const DecorFort: React.FC<{
  zoomDe: number;
  zoomA: number;
  duree: number;
  assombrir?: number;
  flou?: number;
}> = ({ zoomDe, zoomA, duree, assombrir = 0, flou = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Img
        src={staticFile(`${dossier}/C-decor-fort.jpg`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: flou ? `blur(${flou}px)` : undefined,
          scale: String(
            interpolate(frame, [0, duree * fps], [zoomDe, zoomA], {
              ...borne,
              easing: douce,
            }),
          ),
        }}
      />
      <AbsoluteFill style={{ background: couleurs.cendre, opacity: assombrir }} />
    </AbsoluteFill>
  );
};

/** Scène 1 : le clip Veo du fort, ralenti pour durer jusqu'à « Bir Hakeim ». */
const SceneClip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <AbsoluteFill
        style={{
          opacity: interpolate(frame, [0, 1 * fps], [0, 1], borne),
        }}
      >
        <Video
          src={staticFile(`${dossier}/E-clip-fort.mp4`)}
          playbackRate={0.87}
          volume={0.35}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Anneau rouge qui se referme autour du compteur : l'encerclement. */
const Encerclement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const avance = interpolate(frame, [0, 1.6 * fps], [0, 1], {
    ...borne,
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });
  const r = 330;
  const perimetre = 2 * Math.PI * r;
  return (
    <svg
      width={900}
      height={900}
      viewBox="-450 -450 900 900"
      style={{ position: "absolute", left: 960 - 450, top: 520 - 450 }}
    >
      <circle
        r={r}
        fill="none"
        stroke={couleurs.rougeFrance}
        strokeWidth={14}
        strokeDasharray={`${perimetre * avance} ${perimetre}`}
        strokeLinecap="round"
        transform="rotate(-90)"
        opacity={0.9}
      />
      <circle
        r={r + 26}
        fill="none"
        stroke={couleurs.rougeFrance}
        strokeWidth={3}
        strokeDasharray="14 18"
        opacity={0.6 * avance}
        transform={`rotate(${frame * 0.4})`}
      />
    </svg>
  );
};

/** Scène 2 : 3 700 Français libres encerclés. */
const SceneEncercles: React.FC = () => {
  const { fps } = useVideoConfig();
  const duree = T.soldats - T.clipFin;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DecorFort zoomDe={1.08} zoomA={1.16} duree={duree} assombrir={0.5} />
      {/* Fondu enchaîné depuis le clip, qui montre le même lieu. */}
      <AbsoluteFill
        style={{
          background: couleurs.cendre,
          opacity: interpolate(frame, [0, 0.4 * fps], [0.5, 0], borne),
        }}
      />
      <Sequence from={Math.round((T.encercles - T.clipFin) * fps)} layout="none">
        <Encerclement />
      </Sequence>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ marginTop: -40 }}>
          <Compteur valeur={3700} legende="FRANÇAIS LIBRES" />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Scène 3 : les soldats épuisés, la dernière gourde. */
const SceneSoldats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duree = T.koenig - T.soldats;
  return (
    <AbsoluteFill>
      <DecorFort zoomDe={1.25} zoomA={1.3} duree={duree} assombrir={0.35} flou={6} />
      <AbsoluteFill
        style={{
          scale: String(
            interpolate(frame, [0, duree * fps], [1, 1.09], {
              ...borne,
              easing: douce,
            }),
          ),
          transformOrigin: "55% 45%",
        }}
      >
        <Img
          src={staticFile(`${dossier}/soldats.png`)}
          style={{
            position: "absolute",
            width: 1700,
            left: 110,
            top: 150,
          }}
        />
      </AbsoluteFill>
      <Poussiere nombre={35} vent={0.6} />
    </AbsoluteFill>
  );
};

/** Scène 4 : le général Koenig reçoit le message. */
const SceneKoenig: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duree = T.phrase - T.koenig;
  return (
    <AbsoluteFill>
      <DecorFort zoomDe={1.35} zoomA={1.4} duree={duree} assombrir={0.45} flou={9} />
      <AbsoluteFill
        style={{
          translate: `${interpolate(frame, [0, duree * fps], [20, -10], borne)}px 0`,
        }}
      >
        <MarionnetteBuste
          dossier={`${dossier}/koenig`}
          expression={(t) => (t < T.message - T.koenig ? "1" : "2")}
          style={{ width: 860, left: 1000, bottom: -40 }}
        />
      </AbsoluteFill>
      <Sequence from={Math.round((T.nom - T.koenig) * fps)} layout="none">
        <NomPersonnage nom="PIERRE KOENIG" role="Général de brigade · 1re brigade française libre" />
      </Sequence>
      <Poussiere nombre={25} vent={0.5} />
    </AbsoluteFill>
  );
};

/** Scène 5 : la phrase. Le fond s'assombrit, Koenig reste seul dans la lumière. */
const ScenePhrase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const debut = T.phrase;
  const sombre = interpolate(frame, [0, 1 * fps], [0.45, 0.85], {
    ...borne,
    easing: douce,
  });
  // Les mots de la citation, avec guillemets, en temps relatifs à la scène.
  const citation = mots.slice(55).map((m, i, tous) => ({
    mot:
      (i === 0 ? "« " : "") +
      m.mot.replace(/[.,]$/, "") +
      (i === tous.length - 1 ? ". »" : ""),
    debut: m.debut - debut,
    fin: m.fin - debut,
  }));
  const fermeture = interpolate(
    frame,
    [(T.fin - debut - 1) * fps, (T.fin - debut) * fps],
    [0, 1],
    borne,
  );
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <DecorFort zoomDe={1.4} zoomA={1.45} duree={T.fin - debut} assombrir={sombre} flou={12} />
      {/* Projecteur de théâtre sur Koenig. */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 23% 62%, rgba(212,168,75,0.22) 0%, rgba(28,26,23,0) 32%)`,
        }}
      />
      <AbsoluteFill
        style={{
          scale: String(
            interpolate(frame, [0, (T.fin - debut) * fps], [1, 1.05], borne),
          ),
          transformOrigin: "23% 90%",
        }}
      >
        <MarionnetteBuste
          dossier={`${dossier}/koenig`}
          expression={(t) => (t + debut < T.orgueil ? "3" : "4")}
          yeuxFermes={(t) => t + debut >= T.regarde && t + debut < T.orgueil}
          style={{
            width: 760,
            left: 40,
            bottom: -40,
            filter: "drop-shadow(-14px 0 28px rgba(212,168,75,0.35))",
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          left: 760,
          width: 1060,
          justifyContent: "center",
          paddingBottom: 60,
        }}
      >
        <PhraseOr mots={citation} taille={72} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#000", opacity: fermeture }} />
    </AbsoluteFill>
  );
};

export const BirHakeimTest: React.FC = () => {
  const { fps } = useVideoConfig();
  const s = (secondes: number) => Math.round(secondes * fps);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <Sequence name="1. Clip du fort" durationInFrames={s(T.clipFin)}>
        <SceneClip />
      </Sequence>
      <Sequence name="2. Encerclés" from={s(T.clipFin)} durationInFrames={s(T.soldats - T.clipFin)}>
        <SceneEncercles />
      </Sequence>
      <Sequence name="3. Soldats" from={s(T.soldats)} durationInFrames={s(T.koenig - T.soldats)}>
        <SceneSoldats />
      </Sequence>
      <Sequence name="4. Koenig" from={s(T.koenig)} durationInFrames={s(T.phrase - T.koenig)}>
        <SceneKoenig />
      </Sequence>
      <Sequence name="5. La phrase" from={s(T.phrase)} durationInFrames={s(T.fin - T.phrase)}>
        <ScenePhrase />
      </Sequence>

      {/* Cartouche lieu et date, sur « Bir Hakeim ». */}
      <Sequence name="Cartouche" from={s(7.1)} durationInFrames={s(3.2)}>
        <Cartouche texte="BIR HAKEIM — JUIN 1942" duree={3.2} />
      </Sequence>

      {/* Signature visuelle de la chaîne, sur toute la vidéo. */}
      <Vignettage />
      <Grain />

      <Audio src={staticFile(`${dossier}/voix.wav`)} />
    </AbsoluteFill>
  );
};
