import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Poussiere, Vignettage } from "../charte/Ambiance";
import { CarteImage, type ElementCarte, type Point } from "../charte/CarteImage";
import { PlanClip, PlanImage, useSecousse } from "../charte/Plans";
import { creerReperes } from "../charte/reperes";
import { creerParole, gain, Musique, type Piste } from "../charte/Musique";
import { Cartouche, Compteur, NomPersonnage, type Mot } from "../charte/Textes";
import { borne, chargerPolices, couleurs, polices } from "../charte/theme";
import { SceneBuste, SceneCitation } from "../bir-hakeim/scenes";
import { mots } from "./mots-v3";
import { EcranFin, Generique, ScenePhraseOr, Triptyque, Voeux } from "./scenes";

chargerPolices();

const D = "treve-noel-1914";
const img = (nom: string) => `${D}/${nom}.jpg`;
const clip = (nom: string) => `${D}/${nom}.mp4`;
const BARTHAS = { dossier: `${D}/barthas`, ratio: 672 / 378 };
const VOIX = `${D}/voix-v3.wav`;

// ---------------------------------------------------------------------------
// Temps de la vidéo : la voix commence après DEBUT secondes, et un générique de
// GENERIQUE secondes est inséré après l'accroche (la voix est coupée en deux).
// ---------------------------------------------------------------------------
const DEBUT = 0.6;
const GENERIQUE = 4.5;
const FIN_ECRAN = 18;
const FONDU = 0.35;
/** Fondu d'apparition de la toute première image. */
const FONDU_OUVERTURE = 1.2;

const { repere, fin, extrait } = creerReperes(mots);

type Plan = { debut: number; rendu: (duree: number) => React.ReactNode; nom: string; fondu?: number };
type Incrustation = { debut: number; duree: number; rendu: (duree: number) => React.ReactNode; nom: string };

const plans: Plan[] = [];
const incrustations: Incrustation[] = [];
const plan = (nom: string, debut: number, rendu: Plan["rendu"], fondu?: number) => plans.push({ nom, debut, rendu, fondu });
const incruster = (nom: string, debut: number, duree: number, rendu: Incrustation["rendu"]) => incrustations.push({ nom, debut, duree, rendu });
const cartouche = (texte: string, debut: number, duree = 3.4) =>
  incruster(`Cartouche ${texte}`, debut, duree, (d) => <Cartouche texte={texte} duree={d} />);
const compteur = (valeur: number, legende: string, debut: number, duree: number, couleur?: string) =>
  incruster(`Compteur ${legende}`, debut, duree, (d) => (
    <Disparition duree={d}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Compteur valeur={valeur} legende={legende} couleur={couleur} />
      </AbsoluteFill>
    </Disparition>
  ));
const nom = (n: string, role: string, debut: number, duree = 4, cote: "gauche" | "droite" = "gauche") =>
  incruster(`Nom ${n}`, debut, duree, (d) => (
    <Disparition duree={d}>
      <NomPersonnage nom={n} role={role} cote={cote} />
    </Disparition>
  ));

const Disparition: React.FC<{ duree: number; children: React.ReactNode }> = ({ duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [(duree - 0.5) * fps, duree * fps], [1, 0], borne) }}>{children}</AbsoluteFill>;
};

/** Image qui tremble (tirs d'artillerie, fusil brisé). */
// Clip secoué : la secousse suit les tirs du clip, quelle que soit la vitesse de lecture.
const ClipSecoue: React.FC<{ duree: number; src: string; dureeClip: number; tirs: number[]; force?: number }> = ({ duree, src, dureeClip, tirs, force = 10 }) => {
  const vitesse = Math.min(1, Math.max(0.6, dureeClip / duree));
  const secousse = useSecousse(tirs.map((x) => x / vitesse), force);
  return (
    <AbsoluteFill style={{ translate: secousse }}>
      <PlanClip src={src} duree={duree} dureeClip={dureeClip} zoom={1.05} />
    </AbsoluteFill>
  );
};

const ImageSecouee: React.FC<{ duree: number; src: string; chocs: number[]; force?: number; de?: { zoom: number; x?: number; y?: number }; a?: { zoom: number; x?: number; y?: number } }> = ({
  duree,
  src,
  chocs,
  force = 12,
  de = { zoom: 1.08 },
  a = { zoom: 1.2 },
}) => {
  const secousse = useSecousse(chocs, force);
  return (
    <AbsoluteFill style={{ translate: secousse }}>
      <PlanImage src={src} duree={duree} de={de} a={a} />
    </AbsoluteFill>
  );
};

/**
 * Cale le texte exact d'une citation (orthographe du script) sur les temps des mots
 * transcrits : whisper écorche parfois un mot, mais le rythme reste le bon.
 */
const caler = (texte: string, transcrits: Mot[], origine: number): Mot[] => {
  const affiches = texte.split(/\s+/).filter(Boolean);
  const n = affiches.length;
  const m = transcrits.length;
  return affiches.map((mot, i) => {
    const w = transcrits[Math.round((i * (m - 1)) / Math.max(1, n - 1))];
    return { mot, debut: w.debut - origine, fin: w.fin - origine };
  });
};

// ------------------------------- Cartes -------------------------------------
const C1 = img("C1-carte-europe-1914");
const C2 = img("C2-carte-flandre-artois");
const C3 = img("C3-schema-tranchees");
const C4 = img("C4-carte-minervois");
// Le front de l'Ouest fin 1914, de Nieuport à la Suisse (positions en % de C1).
const FRONT: Point[] = [
  [53.5, 12], [54.3, 15], [54, 21], [53.4, 23.5], [54.7, 27.2], [56, 29], [58.5, 30.3],
  [63.5, 31.2], [64.1, 33.7], [66, 33.7], [68.4, 36.5], [69.9, 41.3], [70, 47],
];
// La frontière franco-allemande de 1914 (Alsace-Moselle annexée).
const FRONTIERE: Point[] = [[65.1, 28.3], [65.4, 31.8], [65.8, 33], [68.8, 36.1], [70.2, 37.4], [69.5, 41.7], [68.9, 44], [69.7, 47]];
const PAYS_C1: ElementCarte[] = [
  { type: "texte", texte: "FRANCE", pos: [42, 52], a: 0.2, taille: 52 },
  { type: "texte", texte: "ALLEMAGNE", pos: [83, 24], a: 0.3, taille: 44 },
  { type: "texte", texte: "BELGIQUE", pos: [61, 13], a: 0.4, taille: 30 },
  { type: "texte", texte: "SUISSE", pos: [78, 51], a: 0.5, taille: 30 },
];

// ============================== ACCROCHE ===================================
plan("Les sapins dans la tranchée", repere("Le soir du 24 décembre"), (d) => <PlanImage src={img("D1-sapins-tranchee")} duree={d} de={{ zoom: 1.2, x: 0.3 }} a={{ zoom: 1.05 }} />);
cartouche("FRONT DE L'OUEST — 24 DÉCEMBRE 1914", repere("sur le front") - 0.3, 3.8);
plan("Les sapins s'allument", repere("des petits sapins"), (d) => <PlanClip src={clip("V1-sapins")} duree={d} />);
plan("En face, on écoute", repere("En face les soldats"), (d) => <PlanImage src={img("D2-ecoute")} duree={d} de={{ zoom: 1.05, x: 0.6 }} a={{ zoom: 1.18, x: 0.7, y: 0.45 }} />);
plan("Ils sortent", repere("Et le lendemain"), (d) => <PlanImage src={img("D14-ils-sortent")} duree={d} de={{ zoom: 1.08 }} a={{ zoom: 1.2, x: 0.45, y: 0.6 }} />);
plan("Poignées de main", repere("se serrent la main") - 0.4, (d) => <PlanImage src={img("D15-echanges")} duree={d} de={{ zoom: 1.22, x: 0.45, y: 0.55 }} a={{ zoom: 1.08 }} />);
plan("La trêve de Noël", repere("C'est l'histoire de la trêve"), (d) => <PlanImage src={img("D13-on-s-interpelle")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.15, x: 0.6 }} />);
plan("Un tonnelier", repere("C'est aussi l'histoire"), (d) => <PlanImage src={img("D19-atelier-tonnelier")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.25, x: 0.3, y: 0.45 }} />);
plan("Cent ans", repere("Il a fallu"), (d) => <PlanImage src={img("D30-monument-2015")} duree={d} de={{ zoom: 1.05, x: 0.4 }} a={{ zoom: 1.15, x: 0.55, y: 0.4 }} />);
const COUPURE = fin("soit exaucé") + 0.4;

// ======================= UNE GUERRE QUI DEVAIT ÊTRE COURTE =================
{
  const t = repere("En août 1914");
  plan("Le départ", t, (d) => <PlanImage src={img("D3-depart-aout-1914")} duree={d} de={{ zoom: 1.05, x: 0.4 }} a={{ zoom: 1.18, x: 0.65 }} />);
  cartouche("AOÛT 1914", t + 0.3);
}
{
  const t = repere("le 22 août") - 0.4;
  plan("La charge", t, (d) => <PlanImage src={img("D4-charge-1914")} duree={d} de={{ zoom: 1.1, x: 0.4 }} a={{ zoom: 1.2, x: 0.6 }} assombrir={0.45} />);
  const tP = repere("perd");
  compteur(27000, "SOLDATS FRANÇAIS TUÉS LE 22 AOÛT 1914", tP + 0.2, fin("histoire") - tP + 0.6, couleurs.parchemin);
}
{
  const t = repere("En septembre");
  const tArrete = repere("arrête les Allemands");
  const tContourner = repere("Puis les deux armées");
  const r = (x: number) => x - t;
  plan("Carte : la Marne et la course à la mer", t, (d) => (
    <CarteImage
      src={C1}
      duree={d}
      de={{ zoom: 1.1, x: 0.52, y: 0.3 }}
      a={{ zoom: 1.4, x: 0.54, y: 0.25 }}
      elements={[
        ...PAYS_C1,
        { type: "lieu", nom: "PARIS", pos: [52, 34], a: 0.3, cote: "g", important: true },
        { type: "ligne", points: [[63, 13], [60, 20], [57, 27], [54.8, 31.2]], a: 0.5, duree: r(tArrete) - 0.3, fleche: true },
        { type: "ligne", points: [[52.5, 33], [55.5, 30], [57, 28.5]], a: r(tArrete) + 0.2, duree: 1, fleche: true, couleur: couleurs.bleuFrance, legende: { texte: "LA MARNE", pos: [60, 36] } },
        { type: "ligne", points: [[58, 27], [56.5, 21], [55, 14]], a: r(tContourner) + 0.3, duree: 2.2, fleche: true },
        { type: "ligne", points: [[54, 28.5], [52.3, 21.5], [51.5, 14.5]], a: r(tContourner) + 0.5, duree: 2.2, fleche: true, couleur: couleurs.bleuFrance, legende: { texte: "LA COURSE À LA MER", pos: [41, 19] } },
      ]}
    />
  ));
}
plan("On creuse", repere("La guerre de mouvement"), (d) => <PlanImage src={img("D5-on-creuse")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.18, x: 0.4, y: 0.55 }} />);
{
  const t = repere("Fin novembre");
  plan("Carte : le front", t, (d) => (
    <CarteImage
      src={C1}
      duree={d}
      de={{ zoom: 1.35, x: 0.58, y: 0.3 }}
      a={{ zoom: 1.12, x: 0.58, y: 0.35 }}
      elements={[
        ...PAYS_C1.map((e) => ({ ...e, a: 0 })),
        { type: "lieu", nom: "PARIS", pos: [52, 34], a: 0, cote: "g" },
        { type: "ligne", points: FRONTIERE, a: 0.2, duree: 1, tirets: true, couleur: couleurs.cendre, epaisseur: 5, legende: { texte: "FRONTIÈRE DE 1914", pos: [76, 38] } },
        { type: "ligne", points: FRONT, a: 0.8, duree: 3.2, couleur: couleurs.rougeFrance, epaisseur: 12, legende: { texte: "LE FRONT", pos: [62, 24] } },
        { type: "texte", texte: "MER DU NORD", pos: [49, 5], a: 0.6, taille: 32, couleur: couleurs.bleuFrance },
      ]}
    />
  ));
}
{
  const t = repere("En cinq mois");
  plan("300 000 morts", t, (d) => <PlanImage src={img("D9-no-mans-land")} duree={d} de={{ zoom: 1.2 }} a={{ zoom: 1.1 }} assombrir={0.55} />);
  compteur(300000, "SOLDATS FRANÇAIS TUÉS EN CINQ MOIS", repere("perdu environ"), 4.4);
}

// =========================== LA VIE DANS LES TRANCHÉES ======================
{
  const t = repere("Décembre 1914 il pleut");
  plan("La pluie", t, (d) => <PlanClip src={clip("V2-pluie-tranchee")} duree={d} depuis={3.6} />);
  cartouche("DÉCEMBRE 1914", t + 0.3);
}
plan("La boue", repere("Les hommes vivent"), (d) => <PlanImage src={img("D6-tranchee-boue")} duree={d} de={{ zoom: 1.1, x: 0.5, y: 0.4 }} a={{ zoom: 1.35, x: 0.5, y: 0.85 }} />);
plan("Les rats", repere("Il y a les rats"), (d) => <PlanImage src={img("D7-rats")} duree={d} de={{ zoom: 1.25, x: 0.25, y: 0.5 }} a={{ zoom: 1.08 }} />);
plan("La soupe et le pinard", repere("Il y a le froid"), (d) => <PlanImage src={img("D8-soupe-pinard")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.6, y: 0.6 }} />);
plan("Un enfer", repere("fait vivre un enfer") - 1.2, (d) => <PlanImage src={img("D34-francais-veille-nuit")} duree={d} de={{ zoom: 1.05, x: 0.3 }} a={{ zoom: 1.2, x: 0.3, y: 0.45 }} />);
{
  const t = repere("Entre les lignes");
  const tNML = repere("le No Man's Land") - t;
  plan("Schéma : le no man's land", t, (d) => (
    <CarteImage
      src={C3}
      duree={d}
      de={{ zoom: 1.02 }}
      a={{ zoom: 1.15, x: 0.48 }}
      elements={[{ type: "texte", texte: "NO MAN'S LAND", pos: [48, 52], a: tNML, taille: 76, couleur: couleurs.parchemin, contour: couleurs.cendre }]}
    />
  ));
}
plan("Les morts entre les lignes", repere("où se trouvent"), (d) => <PlanImage src={img("D9-no-mans-land")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.5, y: 0.6 }} />);
plan("La boîte de la princesse Mary", repere("Pour Noël chaque"), (d) => <PlanImage src={img("D10-boite-princess-mary")} duree={d} de={{ zoom: 1.08 }} a={{ zoom: 1.3, x: 0.48, y: 0.55 }} />);
plan("Les sapins allemands", repere("Les Allemands reçoivent"), (d) => <PlanImage src={img("D11-sapins-allemands")} duree={d} de={{ zoom: 1.05, x: 0.6 }} a={{ zoom: 1.18, x: 0.4 }} />);
plan("Les colis français", repere("Les Français eux"), (d) => <PlanImage src={img("D12-colis-francais")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.22, x: 0.5, y: 0.45 }} />);
plan("Trois armées", repere("Trois armées"), (d) => (
  <Triptyque
    duree={d}
    images={[
      { src: img("D2-ecoute"), x: 0.62, legende: "BRITANNIQUES" },
      { src: img("D1-sapins-tranchee"), x: 0.35, legende: "ALLEMANDS" },
      { src: img("D8-soupe-pinard"), x: 0.45, legende: "FRANÇAIS" },
    ]}
  />
));
{
  const t = repere("Le 7 décembre");
  plan("L'appel du pape", t, (d) => <PlanImage src={img("D32-pape-benoit-xv")} duree={d} de={{ zoom: 1.05, x: 0.5 }} a={{ zoom: 1.2, x: 0.62, y: 0.38 }} />);
  cartouche("7 DÉCEMBRE 1914 — APPEL DU PAPE BENOÎT XV", t + 0.2, 3.6);
  plan("Les gouvernements refusent", repere("mais les gouvernements") - 0.2, (d) => <PlanImage src={img("D27-etat-major")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.15, x: 0.5, y: 0.55 }} />);
}

// ===================== LA NUIT OÙ LES ARMES SE SONT TUES ===================
{
  const t = repere("Le 24 décembre au soir");
  const tFl = repere("en Flandre") - t;
  plan("Carte : la Flandre", t, (d) => (
    <CarteImage
      src={C2}
      duree={d}
      de={{ zoom: 1.05 }}
      a={{ zoom: 1.25, x: 0.6, y: 0.4 }}
      elements={[
        { type: "texte", texte: "FLANDRE", pos: [60, 28], a: tFl, taille: 60, couleur: couleurs.rougeFrance },
        { type: "texte", texte: "ARTOIS", pos: [40, 62], a: 0.3, taille: 40 },
        { type: "texte", texte: "BELGIQUE", pos: [78, 32], a: 0.3, taille: 34 },
      ]}
    />
  ));
  cartouche("NUIT DU 24 DÉCEMBRE 1914", t + 0.3);
}
plan("Les lanternes", repere("des lanternes"), (d) => <PlanClip src={clip("V1-sapins")} duree={d} />);
{
  const t = repere("On s'interpelle");
  plan("On s'interpelle", t, (d) => <PlanImage src={img("D13-on-s-interpelle")} duree={d} de={{ zoom: 1.08, x: 0.4 }} a={{ zoom: 1.2, x: 0.6, y: 0.45 }} assombrir={0.15} />);
  const t1 = repere("Weihnachten") - 0.6;
  const t2 = repere("Joyeux Noël");
  const t3 = repere("Merry");
  incruster("Les vœux", t1, fin("Christmas") - t1 + 0.8, (d) => (
    <Voeux
      duree={d}
      lignes={[
        { texte: "« Fröhliche Weihnachten ! »", a: 0 },
        { texte: "« Joyeux Noël ! »", a: t2 - t1 },
        { texte: "« Merry Christmas ! »", a: t3 - t1 },
      ]}
    />
  ));
}
{
  const t = repere("Le lendemain matin");
  plan("Le lendemain matin", t, (d) => <PlanClip src={clip("V3-ils-sortent")} duree={d} />);
  cartouche("25 DÉCEMBRE 1914", t + 0.3);
}
plan("Personne ne tire", repere("Personne ne tire"), (d) => <PlanImage src={img("D14-ils-sortent")} duree={d} de={{ zoom: 1.2, x: 0.4, y: 0.55 }} a={{ zoom: 1.05 }} />);
plan("Les échanges", repere("On échange"), (d) => <PlanImage src={img("D15-echanges")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.45, y: 0.6 }} />);
plan("On enterre les morts", repere("On enterre"), (d) => <PlanImage src={img("D16-enterrer-les-morts")} duree={d} de={{ zoom: 1.05, x: 0.4 }} a={{ zoom: 1.18, x: 0.6 }} />);
{
  const t = repere("On raconte");
  plan("Le ténor", t, (d) => <PlanImage src={img("D17-tenor")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.25, x: 0.4, y: 0.35 }} />);
  nom("WALTER KIRCHHOFF", "Ténor de l'Opéra de Berlin", repere("Walter") - 0.2, 4.2, "droite");
}
{
  const t = repere("Et près de");
  plan("Le match de football", t, (d) => <PlanClip src={clip("V4-football")} duree={d} dureeClip={5} />);
  cartouche("PLOEGSTEERT — BELGIQUE", t + 0.4);
  const t2 = repere("Un lieutenant");
  plan("Le score", t2, (d) => <PlanImage src={img("D18-football")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.55, y: 0.55 }} />);
  // Le score apparaît pendant « Un lieutenant écrira… » et disparaît avant « Côté français ».
  const tScore = t2 + 1.0;
  const tCote = repere("Côté français");
  incruster("Score", tScore, tCote - tScore, (d) => (
    <Disparition duree={d}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 64, letterSpacing: 5, color: couleurs.parchemin, background: "rgba(28,26,23,0.72)", padding: "22px 56px", borderTop: `3px solid ${couleurs.braise}`, borderBottom: `3px solid ${couleurs.braise}` }}>
          ALLEMANDS 3 – 2 BRITANNIQUES
        </div>
      </AbsoluteFill>
    </Disparition>
  ));
  plan("Côté français", tCote, (d) => <PlanImage src={img("D33-francais-tranchee")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.18, x: 0.55, y: 0.5 }} />);
}
{
  const t = repere("Il y a pourtant eu");
  const tS = repere("la Somme") - t;
  const tA = repere("Artois") - t;
  const tR = repere("Reims") - t;
  plan("Carte : fraternisations françaises", t, (d) => (
    <CarteImage
      src={C1}
      duree={d}
      de={{ zoom: 1.5, x: 0.56, y: 0.24 }}
      a={{ zoom: 1.6, x: 0.56, y: 0.24 }}
      elements={[
        { type: "ligne", points: FRONT, a: 0, duree: 0.01, couleur: couleurs.rougeFrance, epaisseur: 12 },
        { type: "lieu", nom: "SOMME", pos: [53.4, 23.5], a: tS, cote: "g", important: true },
        { type: "lieu", nom: "ARTOIS", pos: [54, 20], a: tA, cote: "h", important: true },
        { type: "lieu", nom: "REIMS", pos: [58.5, 30.3], a: tR, cote: "b", important: true },
      ]}
    />
  ));
}
plan("La guerre reprend", repere("Puis la guerre reprend"), (d) => <PlanImage src={img("D9-no-mans-land")} duree={d} de={{ zoom: 1.1 }} a={{ zoom: 1.2 }} assombrir={0.4} />);

// ============================== LOUIS BARTHAS ==============================
{
  const t = repere("Parmi les poilus");
  plan("Louis Barthas", t, (d) => <SceneBuste duree={d} fond={img("D19-atelier-tonnelier")} {...BARTHAS} expression={() => "3"} largeur={1450} cote="droite" />);
  nom("LOUIS BARTHAS", "Tonnelier · 35 ans en 1914", repere("âgé de") - 0.8, 4.4, "gauche");
}
plan("L'atelier", repere("Il est tonnelier"), (d) => <PlanImage src={img("D19-atelier-tonnelier")} duree={d} de={{ zoom: 1.25, x: 0.25, y: 0.5 }} a={{ zoom: 1.1, x: 0.4 }} />);
{
  const t = repere("un village de vignerons") - 0.5;
  plan("Carte : Peyriac-Minervois", t, (d) => (
    <CarteImage
      src={C4}
      duree={d}
      de={{ zoom: 1.05 }}
      a={{ zoom: 1.45, x: 0.36, y: 0.48 }}
      elements={[
        { type: "lieu", nom: "Carcassonne", pos: [27, 54], a: 0.3, cote: "b" },
        { type: "lieu", nom: "Narbonne", pos: [51, 57], a: 0.4, cote: "b" },
        { type: "lieu", nom: "PEYRIAC-MINERVOIS", pos: [35, 46], a: 0.8, cote: "h", important: true },
        { type: "texte", texte: "AUDE", pos: [22, 80], a: 0.5, taille: 44 },
      ]}
    />
  ));
}
plan("Il écrit tout", repere("Mobilisé"), (d) => <PlanImage src={img("D20-barthas-ecrit")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.25, x: 0.5, y: 0.5 }} />);
plan("Les cahiers", repere("Dans des cahiers"), (d) => <PlanImage src={img("D26-cahier")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.3, x: 0.5, y: 0.55 }} />);
{
  const t = repere("En décembre 1915");
  const tAr = repere("où il pleut depuis") - 0.8 - t;
  plan("Carte : Neuville-Saint-Vaast", t, (d) => (
    <CarteImage
      src={C2}
      duree={d}
      de={{ zoom: 1.05 }}
      a={{ zoom: 1.45, x: 0.56, y: 0.68 }}
      elements={[
        { type: "texte", texte: "ARTOIS", pos: [40, 62], a: 0, taille: 40 },
        { type: "lieu", nom: "NEUVILLE-SAINT-VAAST", pos: [56, 68], a: 0.6, cote: "h", important: true },
        { type: "lieu", nom: "Arras", pos: [58, 74], a: tAr, cote: "d" },
      ]}
    />
  ));
  cartouche("DÉCEMBRE 1915", t + 0.3);
}
plan("Les tranchées s'effondrent", repere("Les tranchées s'effondrent"), (d) => <PlanClip src={clip("V5-effondrement")} duree={d} dureeClip={5} />);
plan("Sur les parapets", repere("Pour ne pas se noyer"), (d) => <PlanImage src={img("D21-tranchees-effondrees")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.6, y: 0.4 }} />);
plan("Face à face", repere("En face les Allemands"), (d) => <PlanImage src={img("D22-face-a-face")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.15, x: 0.5, y: 0.45 }} />);
cartouche("10 – 13 DÉCEMBRE 1915", repere("entre le 10") - 0.2, 3.6);
{
  const t = repere("Français et Allemands se regardèrent") - 0.3;
  const m = caler("Français et Allemands se regardèrent, virent qu'ils étaient des hommes tous pareils.", extrait("Français et Allemands", "pareils"), t);
  plan("Citation : tous pareils", t, (d) => <SceneCitation duree={d} mots={m} auteur="LOUIS BARTHAS, CARNETS" fond={img("D22-face-a-face")} />);
}
plan("Pain contre tabac", repere("Personne ne tire"), (d) => <PlanImage src={img("D23-pain-tabac")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.22, x: 0.45, y: 0.45 }} />);
plan("Le regret de Barthas", repere("Et Barthas a ce regret") - 0.1, (d) => <SceneBuste duree={d} fond={img("D23-pain-tabac")} {...BARTHAS} expression={() => "4"} largeur={1450} cote="droite" />);
{
  const t = repere("Ah") - 0.3;
  const m = caler("Ah ! si l'on avait parlé la même langue !", extrait("Ah", "langue"), t);
  plan("Citation : la même langue", t, (d) => <SceneCitation duree={d} mots={m} auteur="LOUIS BARTHAS, CARNETS" fond={img("D23-pain-tabac")} />);
}
// Clip V6 coupé à 4,7 s : ensuite l'orateur lève le bras main ouverte, un geste trop proche d'un salut interdit.
plan("Le discours", repere("Un soldat allemand"), (d) => <PlanClip src={clip("V6-discours")} duree={d} dureeClip={4.7} />);
{
  const t = repere("il prend son fusil") - 0.6;
  const choc = repere("le brise") - t + 0.2;
  plan("Le fusil brisé", t, (d) => <ImageSecouee duree={d} src={img("D25-fusil-brise")} chocs={[choc]} de={{ zoom: 1.1, x: 0.4, y: 0.5 }} a={{ zoom: 1.2, x: 0.35, y: 0.5 }} />);
}
plan("La guerre s'arrête", repere("Pendant quelques jours"), (d) => <PlanImage src={img("D35-cote-a-cote")} duree={d} de={{ zoom: 1.2, x: 0.4, y: 0.55 }} a={{ zoom: 1.05 }} />);

// ================================ LA PHRASE ================================
plan("Barthas sait", repere("Barthas sait"), (d) => <SceneBuste duree={d} fond={img("D26-cahier")} {...BARTHAS} expression={() => "1"} largeur={1450} cote="gauche" assombrir={0.6} />);
{
  const t = repere("Qui sait") - 0.4;
  const m = caler(
    "« Qui sait ! Peut-être un jour sur ce coin de l'Artois on élèvera un monument pour commémorer cet élan de fraternité entre des hommes qui avaient l'horreur de la guerre et qu'on obligeait à s'entretuer malgré leur volonté. »",
    extrait("Qui sait", "volonté"),
    t - 0.3,
  );
  plan("LA PHRASE", t, (d) => <ScenePhraseOr duree={d} fond={img("D26-cahier")} mots={m} taille={54} auteur="LOUIS BARTHAS, DÉCEMBRE 1915" />);
}
plan("Les pieds dans l'eau", repere("Un tonnelier de l'Aude"), (d) => <PlanImage src={img("D21-tranchees-effondrees")} duree={d} de={{ zoom: 1.25, x: 0.6, y: 0.55 }} a={{ zoom: 1.1 }} assombrir={0.2} />);
plan("La fraternité", repere("Pas à la gloire") - 0.2, (d) => <PlanImage src={img("D23-pain-tabac")} duree={d} de={{ zoom: 1.3, x: 0.4, y: 0.45 }} a={{ zoom: 1.15, x: 0.45, y: 0.45 }} />);

// ========================= LA RÉPONSE DES ÉTATS-MAJORS =====================
plan("L'état-major", repere("Mais pour l'état-major"), (d) => <PlanImage src={img("D27-etat-major")} duree={d} de={{ zoom: 1.2, x: 0.5, y: 0.6 }} a={{ zoom: 1.05 }} />);
cartouche("TOUTE FRATERNISATION EST INTERDITE", repere("Toute fraternisation") - 0.1, 3.6);
plan("Les unités déplacées", repere("Certaines unités"), (d) => <PlanImage src={img("D3-depart-aout-1914")} duree={d} de={{ zoom: 1.3, x: 0.7, y: 0.5 }} a={{ zoom: 1.2, x: 0.8 }} assombrir={0.35} filtre="saturate(0.5)" />);
{
  // Clip V7 : salves à 0,21 s et 3,88 s. Lu à environ 0,82× pour que la seconde salve tombe juste avant « des tirs d'artillerie ».
  const t = repere("pour Noël 1915") - 0.3;
  const t2 = repere("des tirs d'artillerie");
  const salve = t2 - t - 0.15;
  plan("Les canons de Noël 1915", t, (d) => <ClipSecoue duree={d} src={clip("V7-canons")} dureeClip={(3.88 * d) / salve} tirs={[0.21, 3.88]} />);
  cartouche("NOËL 1915", t + 0.5);
}
plan("Plus jamais", repere("Il y aura encore"), (d) => <PlanImage src={img("D9-no-mans-land")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.15 }} assombrir={0.2} />);
{
  const t = repere("La guerre va durer");
  plan("Dix millions", t, (d) => <PlanImage src={img("D16-enterrer-les-morts")} duree={d} de={{ zoom: 1.1 }} a={{ zoom: 1.2, x: 0.5, y: 0.6 }} assombrir={0.6} />);
  compteur(10000000, "SOLDATS TUÉS PENDANT LA GUERRE", repere("Elle fera près de"), 4.2);
}
plan("Barthas rentre", repere("lui survivra") - 1.1, (d) => <PlanImage src={img("D29-barthas-retour")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.4, y: 0.45 }} />);
{
  const t = repere("Ses cahiers");
  plan("Les carnets publiés", t, (d) => <PlanImage src={img("D26-cahier")} duree={d} de={{ zoom: 1.3, x: 0.5, y: 0.5 }} a={{ zoom: 1.05 }} />);
  cartouche("1978 — LES CARNETS DE GUERRE DE LOUIS BARTHAS", repere("en 1978") - 0.3, 4);
}

// ============================== CENT ANS PLUS TARD ==========================
{
  const t = repere("Le 17 décembre 2015");
  plan("Le monument", t, (d) => <PlanImage src={img("D30-monument-2015")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.6, y: 0.4 }} />);
  cartouche("NEUVILLE-SAINT-VAAST — 17 DÉCEMBRE 2015", t + 0.3, 4);
}
plan("Les silhouettes", repere("Il est dédié"), (d) => <PlanImage src={img("D30b-silhouettes")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.5, y: 0.5 }} />);

// ================================== SORTIE ==================================
plan("Ces hommes", repere("Ce que ces hommes"), (d) => <PlanImage src={img("D15-echanges")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.15, x: 0.5, y: 0.5 }} />);
plan("Un chant", repere("il suffit d'un"), (d) => <PlanImage src={img("D17-tenor")} duree={d} de={{ zoom: 1.15, x: 0.4, y: 0.4 }} a={{ zoom: 1.25, x: 0.4, y: 0.35 }} />);
plan("Un sapin", repere("d'un sapin"), (d) => <PlanImage src={img("D1-sapins-tranchee")} duree={d} de={{ zoom: 1.2, x: 0.2 }} a={{ zoom: 1.3, x: 0.2 }} />);
plan("Une tranchée", repere("ou d'une tranchée"), (d) => <PlanImage src={img("D21-tranchees-effondrees")} duree={d} de={{ zoom: 1.1 }} a={{ zoom: 1.2 }} />);
plan("L'ennemi redevient un homme", repere("pour que l'ennemi"), (d) => <PlanImage src={img("D23-pain-tabac")} duree={d} de={{ zoom: 1.1 }} a={{ zoom: 1.3, x: 0.45, y: 0.4 }} />);
plan("Sous les bombes", repere("Alors à l'approche"), (d) => <PlanImage src={img("D31-derniere-bougie")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.5, y: 0.45 }} />);
{
  const t = repere("que les armes") - 0.4;
  const m = caler("Que les armes se taisent pour Noël… et qu'elles ne reprennent jamais.", extrait("que les armes", "jamais"), t);
  plan("Le vœu", t, (d) => <ScenePhraseOr duree={d} fond={img("D31-derniere-bougie")} mots={m} taille={68} />);
}
plan("Joyeux Noël", repere("Joyeux Noël"), (d) => <PlanImage src={img("D31-derniere-bougie")} duree={d} de={{ zoom: 1.2, x: 0.5, y: 0.45 }} a={{ zoom: 1.35, x: 0.55, y: 0.4 }} />);
const FIN_VOIX = fin("abonnez-vous") + 0.6;
plan("Fin", repere("Pour découvrir"), (d) => <EcranFin duree={d} />, 0.8);

// ---------------------------------------------------------------------------
const video = (t: number) => DEBUT + t + (t >= COUPURE ? GENERIQUE : 0);
/** Temps de la vidéo pour un temps de la voix (utilisé par les Shorts). */
export const tempsVideo = video;
export const DUREE_TOTALE = video(FIN_VOIX) + FIN_ECRAN;

// ---------------------------------------------------------------------------
// Musique (YouTube Audio Library) : −31 LUFS sous la voix, −18 LUFS sans voix.
// « Douce nuit » au moment des chants (un peu plus présente : −28 LUFS sous la voix).
// Silence sur la phrase de Barthas.
// ---------------------------------------------------------------------------
const M = `${D}/musique`;
const db = (x: number) => Math.pow(10, x / 20);
const niveaux = (lufs: number, sousVoix = -31) => ({ sousVoix: gain(lufs, sousVoix), seule: gain(lufs, -18) });
const pistes: Piste[] = (() => {
  const r = creerReperes(mots);
  const guerre = video(r.repere("En août 1914")) - 1;
  const tranchees = video(r.repere("Décembre 1914 il pleut")) - 1;
  const nuit = video(r.repere("Le 24 décembre au soir")) - 1;
  const barthas = video(r.repere("Parmi les poilus")) - 1;
  const phrase = video(r.repere("Barthas sait"));
  const etatMajor = video(r.repere("Mais pour l'état-major")) - 0.5;
  const centAns = video(r.repere("Le 17 décembre 2015")) - 1;
  return [
    { nom: "Douce nuit (accroche)", src: `${M}/juliush-silent-night-piano.mp3`, debut: 0, fin: guerre + 2, depuis: 13.7, fonduEntree: 0.3, fonduSortie: 3, ...niveaux(-17, -28), correction: () => db(2) },
    // Les 30 premières secondes de Final Boss sont 3 à 4 dB plus faibles que la suite : +3 dB, ramené à 0 vers 1:07.
    { nom: "Final Boss (la guerre)", src: `${M}/myuu-final-boss.mp3`, debut: guerre, fin: tranchees + 2, fonduEntree: 2, fonduSortie: 3, ...niveaux(-11.6), correction: (t) => interpolate(t, [28.5, 31.5], [db(3), 1], borne) },
    { nom: "The New Order (les tranchées)", src: `${M}/aaron-kenny-the-new-order.mp3`, debut: tranchees, fin: nuit + 2, fonduEntree: 2.5, fonduSortie: 3, ...niveaux(-11.1) },
    { nom: "Douce nuit (la nuit de Noël)", src: `${M}/juliush-silent-night-piano.mp3`, debut: nuit, fin: barthas + 2, depuis: 38, fonduEntree: 3, fonduSortie: 3, ...niveaux(-17, -28) },
    { nom: "The New Order (Barthas)", src: `${M}/aaron-kenny-the-new-order.mp3`, debut: barthas, fin: phrase + 2, depuis: 16, fonduEntree: 3, fonduSortie: 3, ...niveaux(-11.1) },
    { nom: "The Battle of 1066 (état-major)", src: `${M}/patrick-patrikios-the-battle-of-1066.mp3`, debut: etatMajor, fin: centAns + 2, depuis: 25, fonduEntree: 2.5, fonduSortie: 3, ...niveaux(-15.7) },
    { nom: "Hope Inspiration (fin)", src: `${M}/atlasaudio-hope-inspiration.mp3`, debut: centAns, fin: DUREE_TOTALE, depuis: 0.7, fonduEntree: 2, fonduSortie: 4, ...niveaux(-13.3) },
  ];
})();
export const PISTES_TREVE = pistes;
const parole = creerParole(mots.map((m) => ({ debut: video(m.debut), fin: video(m.fin) })));

/**
 * muet : sans voix ni musique (les Shorts reprennent l'image et posent leur propre son).
 * sansIncrustations : sans cartouches, compteurs ni noms (trop larges pour un Short vertical).
 */
export const TreveNoel: React.FC<{ muet?: boolean; sansIncrustations?: boolean }> = ({ muet = false, sansIncrustations = false }) => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);
  const plansVideo = plans.map((p, i) => {
    const debut = video(p.debut);
    const finPlan = i + 1 < plans.length ? video(plans[i + 1].debut) : DUREE_TOTALE;
    return { ...p, debutV: debut, finV: finPlan };
  });
  const finAccroche = video(COUPURE - 0.0001);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      {plansVideo.map((p, i) => {
        const coupeAuGenerique = p.debutV < finAccroche && p.finV > finAccroche;
        const finReelle = coupeAuGenerique ? finAccroche + FONDU : p.finV + FONDU;
        const duree = finReelle - p.debutV;
        return (
          <Sequence key={i} name={p.nom} from={f(p.debutV)} durationInFrames={Math.max(1, f(duree))}>
            <Fondu actif={!(muet && i === 0)} duree={i === 0 ? FONDU_OUVERTURE : (p.fondu ?? FONDU)}>
              {p.rendu(duree)}
            </Fondu>
          </Sequence>
        );
      })}
      <Sequence name="Générique" from={f(finAccroche)} durationInFrames={f(GENERIQUE + FONDU)}>
        <Fondu actif duree={0.4}>
          <Generique duree={GENERIQUE} />
        </Fondu>
      </Sequence>
      {(sansIncrustations ? [] : incrustations).map((x, i) => (
        <Sequence key={`i${i}`} name={x.nom} from={f(video(x.debut))} durationInFrames={f(x.duree)}>
          {x.rendu(x.duree)}
        </Sequence>
      ))}
      <Poussiere nombre={12} vent={0.3} />
      <Vignettage />
      <Grain />
      {muet ? null : (
        <>
          <Musique pistes={pistes} parole={parole} />
          <Sequence name="Voix (accroche)" from={f(DEBUT)} durationInFrames={f(COUPURE)}>
            <Audio src={staticFile(VOIX)} />
          </Sequence>
          <Sequence name="Voix (suite)" from={f(DEBUT + COUPURE + GENERIQUE)}>
            <Audio src={staticFile(VOIX)} trimBefore={f(COUPURE)} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};

const Fondu: React.FC<{ actif: boolean; duree: number; children: React.ReactNode }> = ({ actif, duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: actif ? interpolate(frame, [0, duree * fps], [0, 1], borne) : 1 }}>{children}</AbsoluteFill>;
};
