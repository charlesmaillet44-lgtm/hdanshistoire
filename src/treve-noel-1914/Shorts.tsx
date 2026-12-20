import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Freeze, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { creerParole, gain, Musique, type Piste } from "../charte/Musique";
import { borne, chargerPolices, couleurs, polices } from "../charte/theme";
import { motsScript } from "./mots-script";
import { tempsVideo, TreveNoel } from "./TreveNoel";

chargerPolices();

// ---------------------------------------------------------------------------
// Shorts verticaux (1080×1920) tirés de la vidéo : l'image de la vidéo (sans son ni
// cartouches), recadrée, la voix et une musique continue en dessous, de gros
// sous-titres mot à mot, l'accroche en haut, des cartouches et un écran de fin.
// ---------------------------------------------------------------------------

const FPS = 24;
const L = 1080;
const H = 1920;
const FIN = 2.4; // écran de fin (s)
const AVANT = 0.3; // la voix commence 0,3 s avant le premier mot
const VOIX = "treve-noel-1914/voix-v3.wav";
const M = "treve-noel-1914/musique";
const IMG = (nom: string) => `treve-noel-1914/${nom}.jpg`;

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

/** Indices du premier et du dernier mot d'un passage du script, à partir du mot `depuis`. */
const chercher = (texte: string, depuis: number) => {
  const cible = norm(texte);
  for (let i = depuis; i < motsScript.length; i++) {
    let s = "";
    let j = i;
    while (j < motsScript.length && s.length < cible.length) s += norm(motsScript[j++].t);
    if (s.startsWith(cible)) return [i, j - 1] as const;
  }
  throw new Error(`Passage introuvable : « ${texte} »`);
};

/**
 * Cadrage : hauteur de la fenêtre à l'écran (608 = toute la largeur), point centré (0..1 de la largeur),
 * et en option un zoom dans la fenêtre (z) centré sur la hauteur cy (0..1).
 */
type Cadrage = { h: number; cx: number; z?: number; cy?: number };
/**
 * Ce qui remplace l'image de la vidéo, du mot `de` jusqu'au mot `jusqua` : une image fixe (`src`),
 * ou le plan de la vidéo qui commence au mot `plan` (par exemple un gros plan pris ailleurs).
 */
type Remplacement = { de: string; jusqua: string; src?: string; plan?: string; cx?: number; cadrage?: Cadrage };
type Extrait = {
  de: string;
  a: string;
  /** Changements de cadrage, au moment où un mot est dit. */
  cadrages?: { mot: string; c: Cadrage }[];
  /** Images à la place de celle de la vidéo (par exemple une citation trop large pour le format vertical). */
  images?: Remplacement[];
  /**
   * Une autre prise de voix à la place du passage (l'image suit toujours le passage `de` → `a` de la vidéo) :
   * le fichier, sa durée et ses mots (temps dans le fichier).
   */
  voix?: { src: string; duree: number; mots: { t: string; d: number; f: number }[] };
  /** Cartouches posés en haut de l'image, au moment où un mot est dit. */
  cartouches?: { mot: string; texte: string; decalage?: number; duree?: number }[];
};
type DefShort = {
  id: string;
  accroche: string;
  extraits: Extrait[];
  musique: { src: string; depuis: number; lufs: number; fonduEntree: number };
};

const PLEIN: Cadrage = { h: 1150, cx: 0.5 };
/** Gros plan sur le visage trempé de Barthas (plan « Barthas sait »). */
const VISAGE: Cadrage = { h: 1150, cx: 0.51, z: 1.35, cy: 0.62 };
/** Gros plan sur Barthas qui regrette de ne pas parler la même langue (plan « Et Barthas a ce regret »). */
const REGRET: Cadrage = { h: 1150, cx: 0.71, z: 1.35, cy: 0.64 };

/** Mots de la phrase réenregistrée pour le Short 5 (temps dans le fichier, transcription faster-whisper). */
const PHRASE_25_DECEMBRE = [
  ["Le", 0.28, 0.76],
  ["25", 0.76, 1.04],
  ["décembre,", 1.04, 1.52],
  ["des", 1.7, 2.16],
  ["hommes", 2.16, 2.34],
  ["se", 2.34, 2.52],
  ["risquent", 2.52, 2.8],
  ["hors", 2.8, 3.04],
  ["des", 3.04, 3.18],
  ["tranchées,", 3.18, 3.58],
  ["les", 4.06, 4.18],
  ["mains", 4.18, 4.3],
  ["levées", 4.3, 4.62],
  ["et", 4.62, 4.8],
  ["sans", 4.8, 4.96],
  ["arme.", 4.96, 5.38],
].map(([t, d, f]) => ({ t: t as string, d: d as number, f: f as number }));

export const SHORTS: DefShort[] = [
  {
    id: "Short1-Monument",
    accroche: "IL A PRÉDIT SON PROPRE MONUMENT",
    extraits: [
      // Qui est Barthas : on ouvre sur son visage trempé (le plan « Barthas sait »), puis l'atelier, l'Aude, les cahiers.
      {
        de: "Parmi les poilus",
        a: "il écrit tout.",
        cadrages: [{ mot: "Parmi les poilus", c: PLEIN }, { mot: "un village de vignerons", c: { h: 1150, cx: 0.4 } }, { mot: "Mobilisé", c: { h: 1150, cx: 0.47 } }],
        images: [{ de: "Parmi les poilus", jusqua: "Il est tonnelier", plan: "Barthas sait", cadrage: VISAGE }],
        cartouches: [{ mot: "Parmi les poilus", texte: "LOUIS BARTHAS\nTONNELIER DE L'AUDE", decalage: 0.3, duree: 3.8 }],
      },
      // Les tranchées inondées : Français et Allemands montent sur les parapets.
      {
        de: "En décembre 1915",
        a: "la même chose.",
        cadrages: [{ mot: "En décembre 1915", c: { h: 1150, cx: 0.56 } }, { mot: "Les tranchées s'effondrent", c: PLEIN }],
        cartouches: [{ mot: "En décembre 1915", texte: "ARTOIS, DÉCEMBRE 1915", decalage: 0.2 }],
      },
      { de: "« Français et Allemands", a: "tous pareils.", images: [{ de: "« Français et Allemands", jusqua: "Personne ne tire", src: IMG("D22-face-a-face"), cx: 0.5 }] },
      {
        de: "Barthas sait",
        a: "de la paix.",
        cadrages: [{ mot: "Barthas sait", c: VISAGE }, { mot: "Un tonnelier", c: PLEIN }],
        images: [{ de: "Qui sait", jusqua: "Un tonnelier", src: IMG("D20-barthas-ecrit"), cx: 0.45 }],
      },
      {
        de: "Le 17 décembre 2015",
        a: "a été exaucé.",
        cadrages: [{ mot: "Le 17 décembre", c: { h: 1150, cx: 0.27 } }, { mot: "Il est dédié", c: PLEIN }],
        cartouches: [{ mot: "Le 17 décembre", texte: "17 DÉCEMBRE 2015\nNEUVILLE-SAINT-VAAST", duree: 4.5 }],
      },
    ],
    musique: { src: `${M}/atlasaudio-hope-inspiration.mp3`, depuis: 0.7, lufs: -13.3, fonduEntree: 0.4 },
  },
  {
    id: "Short2-Fusil",
    accroche: "IL A BRISÉ SON FUSIL DEVANT L'ENNEMI",
    extraits: [
      {
        de: "entre le 10",
        a: "l'ont décidé.",
        cadrages: [{ mot: "entre le 10", c: PLEIN }, { mot: "Et Barthas a ce regret", c: REGRET }, { mot: "Un soldat allemand", c: PLEIN }],
        images: [
          // Les deux citations (trop larges en vertical) : l'image des deux camps, puis le visage de Barthas.
          { de: "entre le 10", jusqua: "Personne ne tire", src: IMG("D22-face-a-face"), cx: 0.5 },
          { de: "Ah", jusqua: "Un soldat allemand", plan: "Et Barthas a ce regret", cadrage: REGRET },
        ],
        cartouches: [{ mot: "entre le 10", texte: "ARTOIS\n10 – 13 DÉCEMBRE 1915", decalage: 0.1, duree: 3.8 }],
      },
    ],
    musique: { src: `${M}/aaron-kenny-the-new-order.mp3`, depuis: 16, lufs: -11.1, fonduEntree: 0.4 },
  },
  {
    id: "Short3-Football",
    accroche: "NOËL 1914 : UN MATCH DE FOOT ENTRE ENNEMIS",
    extraits: [
      {
        // Le contexte : la veille au soir, en Flandre, les chants d'une tranchée à l'autre.
        de: "Le 24 décembre au soir",
        a: "photos de famille.",
        cadrages: [{ mot: "Le 24 décembre au soir", c: { h: 1150, cx: 0.6 } }, { mot: "des lanternes", c: PLEIN }],
        cartouches: [
          { mot: "Le 24 décembre au soir", texte: "FLANDRE\nNUIT DU 24 DÉCEMBRE 1914", decalage: 0.2, duree: 3.8 },
          { mot: "Le lendemain matin", texte: "25 DÉCEMBRE 1914", decalage: 0.2 },
        ],
      },
      {
        de: "Et près de Ploegsteert",
        a: "trois à deux.",
        cartouches: [
          { mot: "Ploegsteert", texte: "PLOEGSTEERT, BELGIQUE", duree: 2.6 },
          { mot: "Un lieutenant", texte: "ALLEMANDS 3 – 2 BRITANNIQUES", decalage: 0.6, duree: 6 },
        ],
      },
    ],
    musique: { src: `${M}/juliush-silent-night-piano.mp3`, depuis: 38, lufs: -17, fonduEntree: 0.4 },
  },
  {
    id: "Short4-Nuit",
    accroche: "LA NUIT OÙ LES ARMES SE SONT TUES",
    extraits: [{ de: "Le soir du 24 décembre", a: "soit exaucé.", cartouches: [{ mot: "sur le front", texte: "FRONT DE L'OUEST\n24 DÉCEMBRE 1914", duree: 3.6 }] }],
    musique: { src: `${M}/juliush-silent-night-piano.mp3`, depuis: 13.7, lufs: -17, fonduEntree: 0.3 },
  },
  {
    id: "Short5-Interdit",
    accroche: "NOËL 1914 : LA TRÊVE INTERDITE",
    extraits: [
      // Première phrase réenregistrée (« Le 25 décembre » au lieu de « Le lendemain matin »), sur l'image du même passage.
      {
        de: "Le lendemain matin",
        a: "sans arme.",
        voix: { src: "treve-noel-1914/shorts/phrase-25-decembre.wav", duree: 5.56, mots: PHRASE_25_DECEMBRE },
        cartouches: [{ mot: "Le lendemain matin", texte: "25 DÉCEMBRE 1914", decalage: 0.2 }],
      },
      { de: "Personne ne tire", a: "on se rencontre." },
      { de: "Ce sont les soldats", a: "l'ont décidé." },
      {
        de: "Mais pour l'état-major",
        a: "comparable à 1914.",
        cartouches: [
          { mot: "toute fraternisation", texte: "TOUTE FRATERNISATION\nEST INTERDITE", decalage: -0.1, duree: 3.6 },
          { mot: "pour Noël 1915", texte: "NOËL 1915", decalage: 0.2, duree: 3 },
        ],
      },
    ],
    musique: { src: `${M}/patrick-patrikios-the-battle-of-1066.mp3`, depuis: 25, lufs: -15.7, fonduEntree: 0.6 },
  },
];

/** Calcule les extraits d'un Short : temps de voix, place dans le Short, repères en temps du Short. */
const preparer = (def: DefShort) => {
  let t = 0;
  let apres = 0;
  const extraits = def.extraits.map((e, n) => {
    const [i] = chercher(e.de, apres);
    const [, j] = chercher(e.a, i);
    apres = j + 1;
    const avant = i > 0 ? motsScript[i - 1].f : -1;
    const ensuite = j + 1 < motsScript.length ? motsScript[j + 1].d : Infinity;
    const voixDe = Math.max(0, avant + 0.05, motsScript[i].d - AVANT);
    const voixA = Math.min(motsScript[j].f + 0.45, ensuite - 0.05);
    const duree = e.voix ? e.voix.duree : voixA - voixDe;
    const dernier = n === def.extraits.length - 1;
    // Temps (dans l'extrait) où un mot est dit.
    const quand = (mot: string) => motsScript[chercher(mot, i)[0]].d - voixDe;
    const x = {
      ...e,
      i,
      j,
      voixDe,
      voixA,
      duree,
      debutShort: t,
      dureeImage: duree + (dernier ? FIN : 0),
      // L'image reste figée avant le premier mot (le plan de la vidéo y est encore en fondu) et après le dernier.
      figeAvant: motsScript[i].d - voixDe + 0.4,
      figeApres: Math.min(motsScript[j].f + 0.15, ensuite - 0.45) - voixDe,
      cadragesT: (e.cadrages ?? []).map((k) => ({ t: quand(k.mot), c: k.c })),
      // Un remplacement qui commence au premier mot est visible dès la première image.
      imagesT: (e.images ?? []).map((im) => {
        const de = im.de === e.de ? -1 : quand(im.de) - 0.4;
        return { ...im, de, a: quand(im.jusqua) + 0.4, depuis: im.plan ? tempsVideo(motsScript[chercher(im.plan, 0)[0]].d) + 0.5 : 0 };
      }),
      cartouchesT: (e.cartouches ?? []).map((c) => ({ ...c, t: quand(c.mot) + (c.decalage ?? 0) })),
    };
    t += duree;
    return x;
  });
  return { extraits, dureeVoix: t, duree: t + FIN };
};
type ExtraitPrepare = ReturnType<typeof preparer>["extraits"][number];

export const dureeShort = (id: string) => preparer(SHORTS.find((s) => s.id === id)!).duree;

const cadrageA = (k: { t: number; c: Cadrage }[], t: number): Cadrage => {
  if (k.length === 0) return PLEIN;
  if (t <= k[0].t) return k[0].c;
  let c = k[0].c;
  for (let n = 1; n < k.length; n++) {
    // Transition douce de 0,6 s vers le cadrage suivant.
    const p = interpolate(t, [k[n].t - 0.3, k[n].t + 0.3], [0, 1], borne);
    const m = (x: number, y: number) => x + (y - x) * p;
    c = { h: m(c.h, k[n].c.h), cx: m(c.cx, k[n].c.cx), z: m(c.z ?? 1, k[n].c.z ?? 1), cy: m(c.cy ?? 0.5, k[n].c.cy ?? 0.5) };
  }
  return c;
};

const HAUT_FENETRE = (h: number) => H / 2 - h / 2 - 60;

/** Position de l'image 1920×1080 dans une fenêtre de largeur L et de hauteur c.h. */
const placer = (c: Cadrage) => {
  const k = (c.h / 1080) * (c.z ?? 1);
  const largeur = 1920 * k;
  const hauteur = 1080 * k;
  const gauche = Math.min(0, Math.max(L - largeur, L / 2 - c.cx * largeur));
  const haut = Math.min(0, Math.max(c.h - hauteur, c.h / 2 - (c.cy ?? 0.5) * hauteur));
  return { position: "absolute" as const, left: gauche, top: haut, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: "0 0" };
};

/** L'image de la vidéo, recadrée dans une fenêtre verticale. */
const Fenetre: React.FC<{ e: ExtraitPrepare }> = ({ e }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const c = cadrageA(e.cadragesT, t);
  const avant = Math.round(e.figeAvant * FPS);
  const apres = Math.round(e.figeApres * FPS);
  const fige = frame < avant ? avant : frame > apres ? apres : frame;
  return (
    <div style={{ position: "absolute", left: 0, top: HAUT_FENETRE(c.h), width: L, height: c.h, overflow: "hidden", borderTop: `4px solid ${couleurs.or}`, borderBottom: `4px solid ${couleurs.or}` }}>
      <div style={placer(c)}>
        <Freeze frame={fige} active={(f) => f < avant || f > apres}>
          <Sequence from={-Math.round(tempsVideo(e.voixDe) * FPS)} layout="none">
            <TreveNoel muet sansIncrustations />
          </Sequence>
        </Freeze>
      </div>
      {e.imagesT.map((im, n) => {
        const o = interpolate(t, [im.de, im.de + 0.35, im.a - 0.35, im.a], [0, 1, 1, 0], borne);
        if (o <= 0) return null;
        if (im.plan) {
          // Le plan emprunté est figé (0,5 s après son début), avec un lent zoom avant.
          const zoom = interpolate(t, [Math.max(0, im.de), im.a], [1, 1.06], borne);
          return (
            <div key={n} style={{ position: "absolute", inset: 0, opacity: o, transform: `scale(${zoom})` }}>
              <div style={placer(im.cadrage ?? { h: c.h, cx: im.cx ?? 0.5 })}>
                <Freeze frame={0}>
                  <Sequence from={-Math.round(im.depuis * FPS)} layout="none">
                    <TreveNoel muet sansIncrustations />
                  </Sequence>
                </Freeze>
              </div>
            </div>
          );
        }
        return (
          <Img
            key={n}
            src={staticFile(im.src!)}
            style={{
              position: "absolute",
              height: "100%",
              left: "50%",
              top: 0,
              opacity: o,
              transform: `translateX(-${(im.cx ?? 0.5) * 100}%) scale(${interpolate(t, [im.de, im.a], [1.04, 1.14], borne)})`,
              transformOrigin: `${(im.cx ?? 0.5) * 100}% 50%`,
            }}
          />
        );
      })}
    </div>
  );
};

const Accroche: React.FC<{ texte: string }> = ({ texte }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 14 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: polices.titre,
        fontWeight: 700,
        fontSize: texte.length > 30 ? 74 : 84,
        lineHeight: 1.12,
        color: couleurs.or,
        textShadow: "0 0 2px #000, 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9)",
        transform: `scale(${0.85 + 0.15 * s})`,
        opacity: s,
      }}
    >
      {texte}
    </div>
  );
};

const CartoucheShort: React.FC<{ texte: string; duree: number }> = ({ texte, duree }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const o = interpolate(t, [0, 0.3, duree - 0.4, duree], [0, 1, 1, 0], borne);
  return (
    <div style={{ position: "absolute", top: HAUT_FENETRE(PLEIN.h) + 34, left: 0, right: 0, textAlign: "center", opacity: o }}>
      <div
        style={{
          display: "inline-block",
          padding: "12px 28px",
          backgroundColor: "rgba(28,26,23,0.86)",
          borderTop: `3px solid ${couleurs.braise}`,
          borderBottom: `3px solid ${couleurs.braise}`,
          fontFamily: polices.etiquette,
          fontWeight: 600,
          fontSize: 46,
          lineHeight: 1.2,
          letterSpacing: 4,
          color: couleurs.parchemin,
          whiteSpace: "pre-line",
          transform: `translateY(${(1 - o) * -12}px)`,
        }}
      >
        {texte}
      </div>
    </div>
  );
};

type MotShort = { t: string; d: number; f: number; citation: boolean };

/** Sous-titres mot à mot : des groupes courts, le mot dit en or ; les citations en italique. */
const SousTitres: React.FC<{ mots: MotShort[] }> = ({ mots }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const groupes: MotShort[][] = [];
  let g: MotShort[] = [];
  mots.forEach((m, n) => {
    g.push(m);
    const long = g.map((x) => x.t).join(" ").length;
    const suivant = mots[n + 1];
    const pause = suivant ? suivant.d - m.f > 0.6 : true;
    if (/[.,!?:;…»]$/.test(m.t) || long >= 18 || pause || (suivant && suivant.citation !== m.citation)) {
      groupes.push(g);
      g = [];
    }
  });
  if (g.length) groupes.push(g);
  const actif = groupes.find((gr, n) => {
    const fin = Math.min(groupes[n + 1]?.[0].d ?? Infinity, gr[gr.length - 1].f + 0.5);
    return t >= gr[0].d - 0.05 && t < fin - 0.05;
  });
  if (!actif) return null;
  const citation = actif[0].citation;
  // Une clé par style : « Source Sans 3 » n'est pas un nom de police valide sans guillemets, et le navigateur
  // garderait sinon la police de la citation précédente (Garamond italique) sur le sous-titre suivant.
  return (
    <div
      key={citation ? "citation" : "texte"}
      style={{
        position: "absolute",
        top: 1490,
        left: 50,
        right: 50,
        textAlign: "center",
        fontFamily: citation ? polices.citation : polices.etiquette,
        fontStyle: citation ? "italic" : "normal",
        fontWeight: citation ? 500 : 600,
        fontSize: citation ? 84 : 78,
        lineHeight: 1.15,
        color: citation ? couleurs.parchemin : "#fff",
        WebkitTextStroke: "10px #000",
        paintOrder: "stroke",
        textShadow: "0 6px 14px rgba(0,0,0,0.8)",
      }}
    >
      {actif.map((m, n) => (
        <span key={n} style={{ color: t >= m.d - 0.03 && t < m.f + 0.08 ? couleurs.or : undefined }}>
          {m.t.replace(/\u00a0/g, " ")}
          {n < actif.length - 1 ? " " : ""}
        </span>
      ))}
    </div>
  );
};

const EcranFin: React.FC = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 8], [0, 1], borne);
  return (
    <div style={{ position: "absolute", top: 1500, left: 60, right: 60, textAlign: "center", opacity: o }}>
      <div
        style={{
          display: "inline-block",
          padding: "14px 30px",
          backgroundColor: couleurs.rougeFrance,
          border: "4px solid #fff",
          fontFamily: polices.etiquette,
          fontWeight: 600,
          fontSize: 58,
          color: "#fff",
          letterSpacing: 2,
          boxShadow: "0 8px 22px rgba(0,0,0,0.7)",
        }}
      >
        LA VIDÉO COMPLÈTE
        <br />
        SUR LA CHAÎNE
      </div>
    </div>
  );
};

export const ShortTreve: React.FC<{ id: string }> = ({ id }) => {
  const def = SHORTS.find((s) => s.id === id)!;
  const { extraits, dureeVoix, duree } = preparer(def);
  const f = (s: number) => Math.round(s * FPS);

  // Les mots dans le temps du Short ; une citation va de « à ».
  const mots: MotShort[] = [];
  for (const e of extraits) {
    let dansCitation = false;
    const debut = e.voix ? 0 : e.voixDe;
    for (const m of e.voix ? e.voix.mots : motsScript.slice(e.i, e.j + 1)) {
      if (m.t.includes("«")) dansCitation = true;
      mots.push({ t: m.t, d: m.d - debut + e.debutShort, f: m.f - debut + e.debutShort, citation: dansCitation });
      if (m.t.includes("»")) dansCitation = false;
    }
  }
  const parole = creerParole(mots.map((m) => ({ debut: m.d, fin: m.f })));
  const { lufs, ...musique } = def.musique;
  const pistes: Piste[] = [{ nom: "Musique", debut: 0, fin: duree, fonduSortie: 1.6, sousVoix: gain(lufs, -27), seule: gain(lufs, -17), ...musique }];

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, #2a2520 0%, ${couleurs.cendre} 70%)` }}>
      {extraits.map((e, n) => (
        <Sequence key={n} name={`Extrait ${n + 1}`} from={f(e.debutShort)} durationInFrames={f(e.dureeImage)}>
          <Fenetre e={e} />
          {e.voix ? (
            <Audio src={staticFile(e.voix.src)} />
          ) : (
            <Audio
              src={staticFile(VOIX)}
              trimBefore={f(e.voixDe)}
              trimAfter={f(e.voixA)}
              volume={(fr) => interpolate(fr, [0, 1, f(e.duree) - 1, f(e.duree)], [0, 1, 1, 0], borne)}
            />
          )}
          {e.cartouchesT.map((c, k) => (
            <Sequence key={k} from={f(c.t)} durationInFrames={f(c.duree ?? 3.4)}>
              <CartoucheShort texte={c.texte} duree={c.duree ?? 3.4} />
            </Sequence>
          ))}
        </Sequence>
      ))}
      <Accroche texte={def.accroche} />
      <Sequence name="Sous-titres" durationInFrames={f(dureeVoix)}>
        <SousTitres mots={mots} />
      </Sequence>
      <Sequence name="Écran de fin" from={f(dureeVoix + 0.2)}>
        <EcranFin />
      </Sequence>
      <Musique pistes={pistes} parole={parole} />
    </AbsoluteFill>
  );
};
