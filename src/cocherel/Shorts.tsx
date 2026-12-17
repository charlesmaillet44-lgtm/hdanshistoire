import React from "react";
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Vignettage } from "../charte/Ambiance";
import { creerParole, gain, Musique } from "../charte/Musique";
import { PhraseOr, type Mot } from "../charte/Textes";
import { borne, chargerPolices, couleurs, polices } from "../charte/theme";
import { mots as motsTranscrits } from "./mots";

chargerPolices();

/**
 * Shorts YouTube (1080×1920) tirés de la vidéo Cocherel.
 * Chaque Short assemble des extraits de la voix (temps de la voix complète),
 * des plans recadrés en vertical et des sous-titres mot à mot.
 */
const D = "cocherel";
const S = `${D}/scenes`;
const C = `${D}/clips`;
const R = `${D}/personnages/rognes`;
const L = 1080;
const H = 1920;
const FONDU = 0.3;
const douce = Easing.bezier(0.45, 0, 0.55, 1);

// ---------------------------------------------------------------------------
// Plans verticaux
// ---------------------------------------------------------------------------
type Cadre = { x: number; y?: number; zoom?: number };

/** Position d'une image 16:9 en hauteur pleine, centrée sur le point (x, y) de l'image. */
const placer = (c: Cadre, ratio: number) => {
  const h = H * (c.zoom ?? 1);
  const l = h * ratio;
  const left = Math.min(0, Math.max(L - l, L / 2 - (c.x ?? 0.5) * l));
  const top = Math.min(0, Math.max(H - h, H / 2 - (c.y ?? 0.5) * h));
  return { left, top, l, h };
};
const melanger = (a: Cadre, b: Cadre, k: number): Cadre => ({
  x: a.x + (b.x - a.x) * k,
  y: (a.y ?? 0.5) + ((b.y ?? 0.5) - (a.y ?? 0.5)) * k,
  zoom: (a.zoom ?? 1) + ((b.zoom ?? 1) - (a.zoom ?? 1)) * k,
});

const ImageV: React.FC<{ src: string; duree: number; de: Cadre; a: Cadre; flou?: number; assombrir?: number }> = ({ src, duree, de, a, flou = 0, assombrir = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = interpolate(frame, [0, duree * fps], [0, 1], { ...borne, easing: douce });
  const p = placer(melanger(de, a, k), 1344 / 756);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <Img src={staticFile(src)} style={{ position: "absolute", left: p.left, top: p.top, width: p.l, height: p.h, filter: flou ? `blur(${flou}px)` : undefined }} />
      {assombrir ? <AbsoluteFill style={{ background: couleurs.cendre, opacity: assombrir }} /> : null}
    </AbsoluteFill>
  );
};

const ClipV: React.FC<{ src: string; duree: number; cadre: Cadre; vitesse?: number; debut?: number }> = ({ src, duree, cadre, vitesse = 1, debut = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = placer({ ...cadre, zoom: (cadre.zoom ?? 1) * interpolate(frame, [0, duree * fps], [1, 1.04], borne) }, 1280 / 720);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <Video src={staticFile(src)} playbackRate={vitesse} trimBefore={debut ? Math.round(debut * fps) : undefined} volume={0}
        style={{ position: "absolute", left: p.left, top: p.top, width: p.l, height: p.h }} />
    </AbsoluteFill>
  );
};

/** Personnage détouré en bas de l'écran, devant son décor flouté. */
const PersoV: React.FC<{ duree: number; fond: string; cadre: Cadre; images: (t: number) => string; hauteur?: number }> = ({ duree, fond, cadre, images, hauteur = 1150 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const entree = interpolate(t, [0, 0.5], [40, 0], { ...borne, easing: douce });
  const respire = 1 + 0.012 * Math.sin(t * 1.3);
  const liste = Array.from(new Set([0, duree].map(images).concat(images(t))));
  return (
    <AbsoluteFill>
      <ImageV src={`${S}/${fond}.png`} duree={duree} de={{ ...cadre, zoom: 1.15 }} a={{ ...cadre, zoom: 1.22 }} flou={9} assombrir={0.45} />
      {liste.map((im) => (
        <Img key={im} src={staticFile(`${R}/${im}.png`)}
          style={{
            position: "absolute", left: "50%", bottom: -20, height: hauteur, translate: `-50% ${entree}px`, scale: String(respire),
            transformOrigin: "bottom center", opacity: im === images(t) ? 1 : 0,
            filter: "drop-shadow(0 0 40px rgba(0,0,0,0.75))",
          }} />
      ))}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Textes
// ---------------------------------------------------------------------------
const contour = "0 0 3px #000, 0 4px 0 #000, 0 0 22px rgba(0,0,0,0.95)";

/** Titre d'accroche en haut de l'écran. */
const Titre: React.FC<{ grand: string[]; petit: string; duree: number; taille?: number }> = ({ grand, petit, duree, taille = 128 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // Visible dès la première image (souvent utilisée comme vignette du Short).
  const o = interpolate(t, [duree - 0.4, duree], [1, 0], borne);
  const s = 1;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 230, opacity: o }}>
      <div style={{ scale: String(s), textAlign: "center" }}>
        {grand.map((l) => (
          <div key={l} style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: taille, lineHeight: 1.02, color: couleurs.or, textShadow: contour, letterSpacing: 2 }}>{l}</div>
        ))}
        <div style={{ display: "inline-block", marginTop: 26, padding: "8px 26px", background: couleurs.rougeFrance, color: "#fff", fontFamily: polices.etiquette, fontWeight: 700, fontSize: 54, letterSpacing: 3, boxShadow: "0 8px 22px rgba(0,0,0,0.7)" }}>
          {petit}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Sous-titres mot à mot : groupes courts, mot prononcé en doré. */
const SousTitres: React.FC<{ mots: Mot[] }> = ({ mots }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  // Groupes de 3 mots au plus (18 caractères), coupés après une ponctuation.
  const groupes: Mot[][] = [];
  let cour: Mot[] = [];
  mots.forEach((m, i) => {
    cour.push(m);
    const suivant = mots[i + 1];
    const long = cour.map((x) => x.mot).join(" ").length;
    if (!suivant || /[.,;:!?]$/.test(m.mot) || cour.length >= 3 || long > 14 || suivant.debut - m.fin > 0.5) {
      groupes.push(cour);
      cour = [];
    }
  });
  const g = groupes.find((x, i) => t >= x[0].debut - 0.05 && t < (groupes[i + 1]?.[0].debut ?? x[x.length - 1].fin + 0.4) - 0.05 && t <= x[x.length - 1].fin + 0.6);
  if (!g) return null;
  const pop = interpolate(t, [g[0].debut - 0.05, g[0].debut + 0.08], [0.85, 1], borne);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 1430 }}>
      <div style={{ scale: String(pop), textAlign: "center", maxWidth: 960, fontFamily: polices.etiquette, fontWeight: 800, fontSize: 86, lineHeight: 1.1, textTransform: "uppercase", textShadow: contour }}>
        {g.map((m, i) => (
          <React.Fragment key={i}>
            {i > 0 ? " " : null}
            <span style={{ color: t >= m.debut ? couleurs.or : "#fff" }}>{m.mot.replace(/[,;:]$/, "")}</span>
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Assemblage
// ---------------------------------------------------------------------------
type Extrait = { de: number; a: number }; // temps de la voix complète (s)
type PlanShort = { voix: number; rendu: (duree: number) => React.ReactNode }; // début en temps de voix
export type Short = {
  extraits: Extrait[];
  plans: PlanShort[];
  titre: { grand: string[]; petit: string; duree: number; taille?: number };
  fin: { duree: number; rendu: (duree: number) => React.ReactNode };
  musique: { src: string; lufs: number; depuis: number };
  /** Passages de la voix sans sous-titres (la phrase célèbre s'affiche en grand). */
  sansSousTitres?: Extrait[];
  corrections?: Record<string, string>;
};

const AVANT = 0.3; // silence avant la voix
const ENTRE = 0.25; // silence entre deux extraits

/** Temps du Short pour un temps de la voix complète, ou null s'il est hors des extraits. */
const versShort = (s: Short, t: number) => {
  let debut = AVANT;
  for (const e of s.extraits) {
    if (t >= e.de && t <= e.a) return debut + t - e.de;
    debut += e.a - e.de + ENTRE;
  }
  return null;
};
const finVoix = (s: Short) => AVANT + s.extraits.reduce((x, e) => x + e.a - e.de + ENTRE, 0) - ENTRE;
export const dureeShort = (s: Short) => finVoix(s) + s.fin.duree;

const motsVoix = [...motsTranscrits].sort((a, b) => a.debut - b.debut);

export const ShortCocherel: React.FC<{ short: Short; phrase?: Mot[] }> = ({ short: s, phrase = [] }) => {
  const { fps } = useVideoConfig();
  const f = (x: number) => Math.round(x * fps);
  const fv = finVoix(s);
  const total = dureeShort(s);
  // Mots du Short (temps du Short), corrigés.
  const tous = [...motsVoix, ...phrase].sort((a, b) => a.debut - b.debut);
  const mots: Mot[] = tous
    .filter((m) => !(s.sansSousTitres ?? []).some((e) => m.debut >= e.de && m.debut < e.a))
    .flatMap((m) => {
      const d = versShort(s, m.debut);
      const fi = versShort(s, m.fin);
      if (d === null) return [];
      // Correction propre à un mot précis (« mot@début ») ou à toutes ses occurrences.
      const c = s.corrections?.[`${m.mot}@${m.debut.toFixed(2)}`] ?? s.corrections?.[m.mot];
      return [{ mot: c ?? m.mot, debut: d, fin: fi ?? d + 0.3 }];
    });
  const parole = creerParole(tous.flatMap((m) => {
    const d = versShort(s, m.debut);
    return d === null ? [] : [{ debut: d, fin: versShort(s, m.fin) ?? d + 0.3 }];
  }));
  // Le premier plan commence dès la première image (pas de noir pendant le silence de départ).
  const plans = s.plans.map((p, i) => ({ ...p, debut: i === 0 ? 0 : Math.max(0, versShort(s, p.voix) ?? 0) }));
  let debutExtrait = AVANT;
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      {plans.map((p, i) => {
        const fin = i + 1 < plans.length ? plans[i + 1].debut : fv;
        const duree = fin - p.debut + FONDU;
        return (
          <Sequence key={i} from={f(p.debut)} durationInFrames={f(duree)}>
            <FonduV actif={i > 0}>{p.rendu(duree)}</FonduV>
          </Sequence>
        );
      })}
      <Sequence from={f(fv)} durationInFrames={f(s.fin.duree)}>
        <FonduV actif>{s.fin.rendu(s.fin.duree)}</FonduV>
      </Sequence>
      <Vignettage force={0.35} />
      <Grain />
      <SousTitres mots={mots} />
      <Sequence durationInFrames={f(s.titre.duree)}>
        <Titre grand={s.titre.grand} petit={s.titre.petit} duree={s.titre.duree} taille={s.titre.taille} />
      </Sequence>
      <Musique
        pistes={[{ nom: "Musique", src: s.musique.src, debut: 0, fin: total, depuis: s.musique.depuis, fonduEntree: 0.5, fonduSortie: 1.5, sousVoix: gain(s.musique.lufs, -30), seule: gain(s.musique.lufs, -18) }]}
        parole={parole}
      />
      {s.extraits.map((e, i) => {
        const debut = debutExtrait;
        debutExtrait += e.a - e.de + ENTRE;
        return (
          <Sequence key={`v${i}`} from={f(debut)} durationInFrames={f(e.a - e.de)}>
            <Audio src={staticFile(`${D}/voix/voix-cocherel.wav`)} trimBefore={f(e.de)}
              volume={(fr) => interpolate(fr / fps, [0, 0.03, e.a - e.de - 0.05, e.a - e.de], [0, 1, 1, 0], borne)} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

const FonduV: React.FC<{ actif: boolean; children: React.ReactNode }> = ({ actif, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: actif ? interpolate(frame / fps, [0, FONDU], [0, 1], borne) : 1 }}>{children}</AbsoluteFill>;
};

// ---------------------------------------------------------------------------
// Écran de fin et phrase célèbre
// ---------------------------------------------------------------------------
const EcranSuite: React.FC<{ duree: number; fond: React.ReactNode; haut: string; bas: string }> = ({ duree, fond, haut, bas }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const o = interpolate(t, [0.2, 0.6], [0, 1], borne);
  return (
    <AbsoluteFill>
      {fond}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,16,12,0.85) 0%, rgba(20,16,12,0.2) 45%, rgba(20,16,12,0.85) 100%)" }} />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 300, opacity: o, textAlign: "center" }}>
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 84, lineHeight: 1.1, color: couleurs.or, textShadow: contour, maxWidth: 940 }}>{haut}</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 330, opacity: interpolate(t, [0.8, 1.2], [0, 1], borne) }}>
        <div style={{ padding: "12px 30px", background: couleurs.rougeFrance, color: "#fff", fontFamily: polices.etiquette, fontWeight: 700, fontSize: 44, letterSpacing: 2, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(0,0,0,0.7)" }}>{bas}</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: interpolate(t, [duree - 0.5, duree], [0, 1], borne), background: couleurs.cendre }} />
    </AbsoluteFill>
  );
};

const PhraseV: React.FC<{ duree: number; citation: Mot[]; bascule: number }> = ({ duree, citation, bascule }) => (
  <AbsoluteFill>
    <PersoV duree={duree} fond="D5-tournoi-rennes" cadre={{ x: 0.4 }} images={(t) => (t < bascule ? "P4-1" : "P4-2")} hauteur={1000} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,16,12,0.8) 0%, rgba(20,16,12,0.5) 45%, rgba(0,0,0,0) 60%)" }} />
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, paddingLeft: 70, paddingRight: 70 }}>
      <PhraseOr mots={citation} taille={82} />
    </AbsoluteFill>
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Short 1 : « Trop laid pour être aimé »
// ---------------------------------------------------------------------------
const PHRASE: Mot[] = [
  ["Je", 73.831], ["suis", 73.931], ["fort", 74.131], ["laid", 74.311], ["et", 74.592], ["mal", 74.732], ["fait,", 74.912],
  ["jamais", 75.733], ["je", 76.013], ["ne", 76.113], ["serai", 76.193], ["aimé", 76.414], ["des", 76.614], ["dames ;", 76.734],
  ["mais", 77.455], ["je", 77.635], ["saurai", 77.815], ["me", 78.096], ["faire", 78.196], ["craindre", 78.376], ["des", 78.776],
  ["ennemis", 78.897], ["du", 79.157], ["roi.", 79.257],
].map(([mot, debut], i, tous) => ({ mot: mot as string, debut: debut as number, fin: i + 1 < tous.length ? (tous[i + 1][1] as number) - 0.02 : 80.378 }));

const T0 = PHRASE[0].debut - 0.6;
export const SHORT_LAID: Short = {
  extraits: [{ de: 30.78, a: 36.62 }, { de: 48.99, a: 80.2 }], // coupé avant « Pendant » (80,42 s)
  titre: { grand: ["LE PLUS LAID", "DE FRANCE"], petit: "SON HISTOIRE EN 40 S", duree: 3.2 },
  sansSousTitres: [{ de: T0, a: 81 }],
  corrections: { "Guéclin.": "Guesclin.", "qu'on": "que", "l'en": "l'on" },
  musique: { src: `${D}/musique/the-mountain-triumph.mp3`, lufs: -12.2, depuis: 20 },
  plans: [
    { voix: 30.78, rendu: (d) => <ImageV src={`${D}/miniatures/M1b-plus-laid.jpg`} duree={d} de={{ x: 0.71, y: 0.45, zoom: 1.25 }} a={{ x: 0.71, y: 0.4, zoom: 1.4 }} /> },
    { voix: 49.04, rendu: (d) => <PersoV duree={d} fond="D3-manoir-enfant" cadre={{ x: 0.5 }} images={() => "P3-1"} hauteur={1100} /> },
    { voix: 53.97, rendu: (d) => <ImageV src={`${S}/D3-manoir-enfant.png`} duree={d} de={{ x: 0.35, zoom: 1.05 }} a={{ x: 0.25, y: 0.55, zoom: 1.2 }} /> },
    { voix: 56.6, rendu: (d) => <ImageV src={`${S}/D4-bande-enfants.png`} duree={d} de={{ x: 0.45 }} a={{ x: 0.3, y: 0.45, zoom: 1.15 }} /> },
    { voix: 59.87, rendu: (d) => <ImageV src={`${S}/D5-tournoi-rennes-v2.png`} duree={d} de={{ x: 0.6 }} a={{ x: 0.4, zoom: 1.1 }} /> },
    { voix: 65.77, rendu: (d) => <ImageV src={`${S}/D5-tournoi-rennes.png`} duree={d} de={{ x: 0.45, zoom: 1.05 }} a={{ x: 0.3, y: 0.45, zoom: 1.2 }} /> },
    { voix: 67.71, rendu: (d) => <ClipV src={`${C}/V6-tournoi.mp4`} duree={d} cadre={{ x: 0.62 }} vitesse={0.75} /> },
    { voix: 70.9, rendu: (d) => <PersoV duree={d} fond="D5-tournoi-rennes" cadre={{ x: 0.4 }} images={() => "P4-1"} hauteur={1000} /> },
    {
      voix: T0,
      rendu: (d) => (
        <PhraseV duree={d} bascule={PHRASE.find((m) => m.mot === "mais")!.debut - T0}
          citation={PHRASE.map((m, i) => ({ mot: (i === 0 ? "« " : "") + m.mot + (i === PHRASE.length - 1 ? " »" : ""), debut: m.debut - T0, fin: m.fin - T0 }))} />
      ),
    },
  ],
  fin: {
    duree: 3.6,
    rendu: (d) => (
      <EcranSuite duree={d} haut="Puis il a sauvé le sacre du roi…" bas="L'HISTOIRE COMPLÈTE SUR LA CHAÎNE"
        fond={<ClipV src={`${C}/V10-sacre.mp4`} duree={d} cadre={{ x: 0.42 }} debut={4} />} />
    ),
  },
};

export const ShortLaid: React.FC = () => <ShortCocherel short={SHORT_LAID} phrase={PHRASE} />;

// ---------------------------------------------------------------------------
// Short 2 : « La colline imprenable »
// ---------------------------------------------------------------------------
const CORRECTIONS = {
  "capital": "captal", "capital.": "captal.", "capitale": "captal", "Butch": "Buch", "Butch.": "Buch.",
  "guéclin.": "Guesclin.", "guéclin,": "Guesclin,", "Guéclin,": "Guesclin,", "Guéclin.": "Guesclin.", "Duguay-Clin": "Du Guesclin", "Duguayclin": "Du Guesclin",
  "Ces": "Ses", "l'anglais": "l'Anglais", "anglo-navarais": "Anglo-Navarrais", "Dinant,": "Dinan,", "pucelle": "Pucelle",
  "commence": "commencent", "reçu.": "reçus.", "Cocherelle,": "Cocherel,",
};

export const SHORT_COLLINE: Short = {
  extraits: [
    { de: 181.06, a: 189.0 }, // Le captal de Buch a choisi son terrain… ne pas bouger.
    { de: 217.52, a: 231.6 }, // C'est là que le chevalier le plus laid… nous partons.
    { de: 232.78, a: 236.38 }, // L'armée française lance donc une première attaque et fait demi-tour.
    { de: 243.11, a: 258.38 }, // Mais l'un de ses capitaines… Ses hommes font volte-face.
    { de: 264.28, a: 279.0 }, // Et au plus fort du combat… Du Guesclin avait préparé son coup… Capturer le captal.
    { de: 279.93, a: 282.18 }, // Le captal de Buch est donc fait prisonnier.
    { de: 287.70, a: 289.94 }, // La victoire française est totale.
  ],
  titre: { grand: ["LA COLLINE", "IMPRENABLE"], petit: "LA RUSE DE DU GUESCLIN", duree: 3.2, taille: 120 },
  corrections: { ...CORRECTIONS, "du@255.88": "Du" },
  musique: { src: `${D}/musique/fantasy-adventure-trailer.mp3`, lufs: -8.1, depuis: 25 },
  plans: [
    { voix: 181.06, rendu: (d) => <ImageV src={`${S}/D2-colline-cocherel.png`} duree={d} de={{ x: 0.3, y: 0.6, zoom: 1.0 }} a={{ x: 0.5, y: 0.25, zoom: 1.35 }} /> },
    { voix: 187.2, rendu: (d) => <PersoV duree={d} fond="D2-colline-cocherel" cadre={{ x: 0.5, y: 0.3 }} images={() => "P7-1"} hauteur={1050} /> },
    { voix: 217.52, rendu: (d) => <PersoV duree={d} fond="D14-conseil" cadre={{ x: 0.6 }} images={(t) => (t < 4.6 ? "P2-1" : "P2-2")} hauteur={640} /> },
    { voix: 225.95, rendu: (d) => <ImageV src={`${S}/D14-conseil.png`} duree={d} de={{ x: 0.6, zoom: 1.0 }} a={{ x: 0.62, y: 0.45, zoom: 1.2 }} /> },
    { voix: 232.78, rendu: (d) => <ClipV src={`${C}/V2-fausse-retraite.mp4`} duree={d} cadre={{ x: 0.5 }} vitesse={0.8} /> },
    { voix: 243.11, rendu: (d) => <ImageV src={`${S}/D16-jouel-descend.png`} duree={d} de={{ x: 0.5, zoom: 1.05 }} a={{ x: 0.52, y: 0.4, zoom: 1.25 }} /> },
    { voix: 249.6, rendu: (d) => <ClipV src={`${C}/V3-descente.mp4`} duree={d} cadre={{ x: 0.5 }} vitesse={0.8} /> },
    { voix: 254.56, rendu: (d) => <PersoV duree={d} fond="D17-volte-face" cadre={{ x: 0.4 }} images={() => "P2-3"} hauteur={640} /> },
    { voix: 256.88, rendu: (d) => <ClipV src={`${C}/V8-volte-face.mp4`} duree={d} cadre={{ x: 0.35 }} vitesse={0.6} /> },
    { voix: 264.28, rendu: (d) => <ClipV src={`${C}/V9-reserve-charge.mp4`} duree={d} cadre={{ x: 0.5 }} debut={3.3} vitesse={0.8} /> },
    { voix: 271.36, rendu: (d) => <ImageV src={`${S}/D33-reserve-ordre.png`} duree={d} de={{ x: 0.3, y: 0.45, zoom: 1.0 }} a={{ x: 0.68, y: 0.4, zoom: 1.15 }} /> },
    { voix: 276.94, rendu: (d) => <ImageV src={`${S}/D33-reserve-ordre.png`} duree={d} de={{ x: 0.3, y: 0.35, zoom: 1.3 }} a={{ x: 0.3, y: 0.3, zoom: 1.55 }} /> },
    { voix: 279.93, rendu: (d) => <ImageV src={`${S}/D20-captal-capture.png`} duree={d} de={{ x: 0.45, zoom: 1.0 }} a={{ x: 0.45, y: 0.45, zoom: 1.2 }} /> },
    { voix: 287.7, rendu: (d) => <ImageV src={`${S}/D21-apres-bataille.png`} duree={d} de={{ x: 0.5, zoom: 1.05 }} a={{ x: 0.5, y: 0.35, zoom: 1.15 }} /> },
  ],
  fin: {
    duree: 3.4,
    rendu: (d) => (
      <EcranSuite duree={d} haut="Trois jours plus tard, le roi était sacré." bas="L'HISTOIRE COMPLÈTE SUR LA CHAÎNE"
        fond={<ClipV src={`${C}/V10-sacre.mp4`} duree={d} cadre={{ x: 0.42 }} debut={4.4} />} />
    ),
  },
};
export const ShortColline: React.FC = () => <ShortCocherel short={SHORT_COLLINE} />;

// ---------------------------------------------------------------------------
// Short 3 : « Les clés sur son cercueil »
// ---------------------------------------------------------------------------
export const SHORT_CLES: Short = {
  extraits: [
    { de: 325.9, a: 355.62 }, // En juillet 1380… la nécropole des rois de France.
    { de: 364.8, a: 370.45 }, // Deux mois plus tard… côte à côte.
    { de: 372.29, a: 389.75 }, // Près de 50 ans plus tard… montré le chemin. (avant « Aujourd'hui »)
  ],
  titre: { grand: ["LES CLÉS", "SUR SON", "CERCUEIL"], petit: "L'HOMMAGE DE SES ENNEMIS", duree: 3.4, taille: 120 },
  corrections: { ...CORRECTIONS, "Il@346.66": "Ils", "rendait@346.98": "rendaient", "il@348.69": "ils", "rendait@348.95": "rendaient" },
  musique: { src: `${D}/musique/triumphant-long.mp3`, lufs: -12.3, depuis: 60 },
  plans: [
    { voix: 325.9, rendu: (d) => <ImageV src={`${S}/D25-chateauneuf.png`} duree={d} de={{ x: 0.5, y: 0.5, zoom: 1.0 }} a={{ x: 0.3, y: 0.25, zoom: 1.3 }} /> },
    { voix: 332.0, rendu: (d) => <ImageV src={`${S}/D25-chateauneuf.png`} duree={d} de={{ x: 0.3, y: 0.25, zoom: 1.3 }} a={{ x: 0.28, y: 0.22, zoom: 1.5 }} assombrir={0.3} /> },
    { voix: 339.72, rendu: (d) => <ClipV src={`${C}/V4-cles.mp4`} duree={d} cadre={{ x: 0.5 }} vitesse={0.6} /> },
    { voix: 346.62, rendu: (d) => <ImageV src={`${S}/D26-cles-cercueil.png`} duree={d} de={{ x: 0.5, zoom: 1.05 }} a={{ x: 0.5, y: 0.5, zoom: 1.25 }} /> },
    { voix: 351.07, rendu: (d) => <ImageV src={`${S}/D28-saint-denis-gisant.png`} duree={d} de={{ x: 0.2, y: 0.45, zoom: 1.2 }} a={{ x: 0.6, y: 0.62, zoom: 1.1 }} /> },
    { voix: 364.8, rendu: (d) => <PersoV duree={d} fond="D28-saint-denis-gisant" cadre={{ x: 0.4 }} images={() => "P5-3"} hauteur={1150} /> },
    { voix: 367.28, rendu: (d) => <ImageV src={`${S}/D28-saint-denis-gisant.png`} duree={d} de={{ x: 0.55, y: 0.6, zoom: 1.1 }} a={{ x: 0.6, y: 0.62, zoom: 1.3 }} /> },
    { voix: 372.29, rendu: (d) => <ImageV src={`${S}/D29-jeanne-anneau.png`} duree={d} de={{ x: 0.5, zoom: 1.0 }} a={{ x: 0.75, y: 0.45, zoom: 1.1 }} /> },
    { voix: 378.6, rendu: (d) => <PersoV duree={d} fond="D29-jeanne-anneau" cadre={{ x: 0.75 }} images={() => "P9-2"} hauteur={1000} /> },
    { voix: 380.44, rendu: (d) => <ImageV src={`${S}/D29-jeanne-anneau.png`} duree={d} de={{ x: 0.3, zoom: 1.05 }} a={{ x: 0.5, y: 0.5, zoom: 1.15 }} /> },
    { voix: 383.4, rendu: (d) => <ImageV src={`${S}/D30-anneau-veuve-v2.png`} duree={d} de={{ x: 0.35, y: 0.5, zoom: 1.0 }} a={{ x: 0.32, y: 0.62, zoom: 1.3 }} /> },
  ],
  fin: {
    duree: 3.4,
    rendu: (d) => (
      <EcranSuite duree={d} haut="Le plus laid de France repose parmi les rois." bas="L'HISTOIRE COMPLÈTE SUR LA CHAÎNE"
        fond={<ImageV src={`${S}/D30-anneau-veuve-v2.png`} duree={d} de={{ x: 0.32, y: 0.62, zoom: 1.3 }} a={{ x: 0.32, y: 0.62, zoom: 1.38 }} />} />
    ),
  },
};
export const ShortCles: React.FC = () => <ShortCocherel short={SHORT_CLES} />;
