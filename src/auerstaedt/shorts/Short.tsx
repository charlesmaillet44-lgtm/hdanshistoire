import React from "react";
import { AbsoluteFill, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio, Video } from "@remotion/media";
import { chargerPolices, couleurs } from "../../charte/theme";
import { gain } from "../../charte/Musique";
import { PlanImage } from "../../charte/Plans";
import { Rapport } from "../scenes";

const attente = delayRender("polices");
chargerPolices().then(() => continueRender(attente));

export type Segment = { src: string; debut: number; duree: number; rapport?: { t26: number; t60: number } };

/** Plan « 26 000 contre 60 000 » de la vidéo complète, recalé sur la phrase du short. */
const SceneRapport: React.FC<{ duree: number; t26: number; t60: number }> = ({ duree, t26, t60 }) => (
  <AbsoluteFill>
    <PlanImage src="auerstaedt/D13-brouillard-leve.jpg" duree={duree} de={{ zoom: 1.15 }} a={{ zoom: 1.25, x: 0.45 }} assombrir={0.35} />
    <Sequence from={Math.round((t26 - 0.25) * 24)}>
      <Rapport duree={duree - t26 + 0.25 + 1} a={{ chiffre: "26 000", texte: "FRANÇAIS" }} b={{ chiffre: "60 000", texte: "PRUSSIENS" }} tB={t60 - t26 + 0.25} />
    </Sequence>
  </AbsoluteFill>
);
export type MotShort = { m: string; d: number; f: number };
export const FIN_SHORT = 2.6;
const FONDU = 0.3;
const SERIF = "serif";
const SANS = '"Source Sans 3", sans-serif';
const contour = "0 0 4px #000, 0 4px 0 #000, 0 0 20px rgba(0,0,0,0.9)";

/** Groupes de 1 à 3 mots pour les sous-titres, coupés à la ponctuation. */
const grouper = (mots: MotShort[]) => {
  const g: MotShort[][] = [];
  let cur: MotShort[] = [];
  // « 26 » + « 000 » → « 26 000 » : un nombre ne doit jamais être coupé entre deux groupes
  const fusion: MotShort[] = [];
  for (const m of mots) {
    const p = fusion[fusion.length - 1];
    if (p && /^\d{1,3}$/.test(p.m) && /^\d{3}\b/.test(m.m)) fusion[fusion.length - 1] = { ...p, m: `${p.m} ${m.m}`, f: m.f };
    else fusion.push(m);
  }
  for (const m of fusion) {
    cur.push(m);
    const long = cur.map((x) => x.m).join(" ").length;
    if (/[.,;:!?»]$/.test(m.m) || cur.length >= 3 || long > 16) {
      g.push(cur);
      cur = [];
    }
  }
  if (cur.length) g.push(cur);
  return g;
};

const Morceau: React.FC<{ s: Segment; premier: boolean; dernier: boolean; flou?: boolean }> = ({ s, premier, dernier, flou }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const volume = (f: number) => Math.min(premier ? 1 : interpolate(f / fps, [0, FONDU], [0, 1], { extrapolateRight: "clamp" }), dernier ? interpolate(f / fps, [s.duree - 0.35, s.duree], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1);
  const entree = premier ? 1 : interpolate(t, [0, FONDU], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: entree }}>
      {s.rapport ? (
        <>
          {flou ? null : <Audio src={staticFile(s.src)} volume={volume} />}
          <div style={flou ? { position: "absolute", width: 1920, height: 1080, left: (1080 - 1920 * 1.9) / 2, top: 0, transformOrigin: "0 0", scale: "1.9", filter: "blur(28px) brightness(0.45) saturate(1.2)" } : { position: "absolute", width: 1920, height: 1080, left: (1080 - 1080 * 1.18) / 2, top: 600, transformOrigin: "0 0", scale: String((1080 * 1.18) / 1920) }}>
            <SceneRapport duree={s.duree} t26={s.rapport.t26} t60={s.rapport.t60} />
          </div>
        </>
      ) : (
        <Video
          src={staticFile(s.src)}
          volume={flou ? 0 : volume}
          style={
            flou
              ? { position: "absolute", width: 1920 * 1.9, height: 1080 * 1.9, left: (1080 - 1920 * 1.9) / 2, top: 0, objectFit: "cover", filter: "blur(28px) brightness(0.45) saturate(1.2)" }
              : { position: "absolute", width: 1080 * 1.18, height: 608 * 1.18, left: (1080 - 1080 * 1.18) / 2, top: 600, objectFit: "cover" }
          }
        />
      )}
    </AbsoluteFill>
  );
};

export const Short: React.FC<{
  segments: Segment[];
  mots: MotShort[];
  duree: number;
  accroche: string;
  surtitre: string;
  musiqueFin?: { src: string; depuis: number; lufs: number };
}> = ({ segments, mots, duree, accroche, surtitre, musiqueFin }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const groupes = React.useMemo(() => grouper(mots), [mots]);
  const g = groupes.find((x, i) => t >= x[0].d - 0.05 && t < (groupes[i + 1]?.[0].d ?? x[x.length - 1].f + 0.6) - 0.05);
  const fin = interpolate(t, [duree, duree + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: couleurs.cendre }}>
      {segments.map((s, i) => (
        <Sequence key={`f${i}`} from={Math.round(s.debut * fps)} durationInFrames={Math.round(s.duree * fps)}>
          <Morceau s={s} premier={i === 0} dernier={i === segments.length - 1} flou />
        </Sequence>
      ))}
      {segments.map((s, i) => (
        <Sequence key={`v${i}`} from={Math.round(s.debut * fps)} durationInFrames={Math.round(s.duree * fps)}>
          <Morceau s={s} premier={i === 0} dernier={i === segments.length - 1} />
        </Sequence>
      ))}
      {musiqueFin ? (
        <Sequence from={Math.round((duree - 0.4) * fps)}>
          <Audio
            src={staticFile(musiqueFin.src)}
            trimBefore={Math.round(musiqueFin.depuis * fps)}
            volume={(f) => gain(musiqueFin.lufs, -18) * interpolate(f / fps, [0, 1, FIN_SHORT - 0.6, FIN_SHORT + 0.4], [0.3, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </Sequence>
      ) : null}
      {/* Surtitre et accroche */}
      <div style={{ position: "absolute", top: 170, left: 60, right: 60, textAlign: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 6, color: couleurs.parchemin, opacity: 0.85, textShadow: contour }}>{surtitre}</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 88, lineHeight: 1.05, color: couleurs.or, marginTop: 18, textShadow: contour }}>{accroche}</div>
      </div>
      {/* Sous-titres mot par mot */}
      {g && t < duree ? (
        <div style={{ position: "absolute", top: 1420, left: 40, right: 40, textAlign: "center", fontFamily: SANS, fontWeight: 600, fontSize: 92, lineHeight: 1.1, textShadow: contour }}>
          {g.map((m, i) => (
            <span key={i} style={{ color: t >= m.d - 0.03 ? couleurs.or : "#fff", marginRight: i < g.length - 1 ? 22 : 0 }}>
              {m.m.toUpperCase()}
            </span>
          ))}
        </div>
      ) : null}
      {/* Fin */}
      <AbsoluteFill style={{ opacity: fin, backgroundColor: "rgba(20,14,10,0.82)", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 48, letterSpacing: 6, color: couleurs.parchemin }}>LA SUITE ?</div>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 84, lineHeight: 1.1, color: couleurs.or, margin: "24px 60px" }}>L'histoire complète d'Auerstaedt</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 50, color: "#fff", padding: "10px 28px", backgroundColor: couleurs.rougeFrance }}>SUR LA CHAÎNE HDANSHISTOIRE</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
