import React from "react";
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Poussiere, Vignettage } from "../charte/Ambiance";
import { PlanClip, PlanImage, useSecousse } from "../charte/Plans";
import { creerReperes } from "../charte/reperes";
import { creerParole, gain, Musique, type Piste } from "../charte/Musique";
import { Cartouche, NomPersonnage, type Mot } from "../charte/Textes";
import { borne, chargerPolices, couleurs } from "../charte/theme";
import { BRETIGNY, CALAIS_ANGLAIS, CarteFrance, type Vue } from "./CarteFrance";
import { mots as motsTranscrits } from "./mots";
import { EcranFin, Generique, SceneSaintDenis, ScenePerso, ScenePhrase } from "./scenes";

chargerPolices();

const D = "cocherel";
const S = `${D}/scenes`;
const C = `${D}/clips`;

// La transcription a sauté la phrase culte : ses temps viennent de la première
// transcription (prises 1 à 8), recalés de −0,49 s sur la voix assemblée.
const PHRASE: Mot[] = [
  ["Je", 73.831], ["suis", 73.931], ["fort", 74.131], ["laid", 74.311], ["et", 74.592], ["mal", 74.732], ["fait,", 74.912],
  ["jamais", 75.733], ["je", 76.013], ["ne", 76.113], ["serai", 76.193], ["aimé", 76.414], ["des", 76.614], ["dames ;", 76.734],
  ["mais", 77.455], ["je", 77.635], ["saurai", 77.815], ["me", 78.096], ["faire", 78.196], ["craindre", 78.376], ["des", 78.776],
  ["ennemis", 78.897], ["du", 79.157], ["roi.", 79.257],
].map(([mot, debut], i, tous) => ({ mot: mot as string, debut: debut as number, fin: i + 1 < tous.length ? (tous[i + 1][1] as number) - 0.02 : 80.378 }));
const mots: Mot[] = [...motsTranscrits, ...PHRASE].sort((a, b) => a.debut - b.debut);

// ---------------------------------------------------------------------------
// Temps de la vidéo : la voix commence après DEBUT secondes ; un générique de
// GENERIQUE secondes est inséré après l'accroche.
// ---------------------------------------------------------------------------
const DEBUT = 0.6;
const GENERIQUE = 4.5;
const FIN_ECRAN = 18;
const FONDU = 0.35;

const { repere, fin } = creerReperes(mots);

type Plan = { debut: number; rendu: (duree: number) => React.ReactNode; nom: string; fondu?: number };
type Incrustation = { debut: number; duree: number; rendu: (duree: number) => React.ReactNode; nom: string };
const plans: Plan[] = [];
const incrustations: Incrustation[] = [];
const plan = (nom: string, debut: number, rendu: Plan["rendu"], fondu?: number) => plans.push({ nom, debut, rendu, fondu });
const incruster = (nom: string, debut: number, duree: number, rendu: Incrustation["rendu"]) => incrustations.push({ nom, debut, duree, rendu });
const cartouche = (texte: string, debut: number, duree = 3.4) => incruster(`Cartouche ${texte}`, debut, duree, (d) => <Cartouche texte={texte} duree={d} />);
const nom = (n: string, role: string, debut: number, duree = 4, cote: "gauche" | "droite" = "gauche") =>
  incruster(`Nom ${n}`, debut, duree, (d) => <Disparition duree={d}><NomPersonnage nom={n} role={role} cote={cote} /></Disparition>);

const Disparition: React.FC<{ duree: number; children: React.ReactNode }> = ({ duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [(duree - 0.5) * fps, duree * fps], [1, 0], borne) }}>{children}</AbsoluteFill>;
};

/** Image fixe (raccourci). */
const img = (src: string, de: { zoom: number; x?: number; y?: number }, a: { zoom: number; x?: number; y?: number }, assombrir = 0) =>
  (d: number) => <PlanImage src={`${S}/${src}.png`} duree={d} de={de} a={a} assombrir={assombrir} />;
/** Clip Veo de 4 s, ralenti au besoin. */
const clip = (src: string, vitesseFixe?: number, debut = 0, dureeClip = 4) => (d: number) => (
  <PlanClip src={`${C}/${src}.mp4`} duree={d} dureeClip={dureeClip} vitesseFixe={vitesseFixe} debut={debut} />
);
/** Personnage détouré devant un décor. */
const perso = (fond: string, images: (t: number) => string, opts: Partial<React.ComponentProps<typeof ScenePerso>> = {}) =>
  (d: number) => <ScenePerso duree={d} fond={`${S}/${fond}.png`} images={images} {...opts} />;

/** La mêlée : image qui secoue, poussière. */
const SceneMelee: React.FC<{ duree: number; src: string; chocs: number[] }> = ({ duree, src, chocs }) => {
  const secousse = useSecousse(chocs, 10);
  return (
    <AbsoluteFill style={{ translate: secousse }}>
      <PlanImage src={src} duree={duree} de={{ zoom: 1.08 }} a={{ zoom: 1.22, x: 0.5, y: 0.55 }} />
      <Poussiere nombre={45} vent={1.1} couleur="rgba(200,170,120,0.5)" />
    </AbsoluteFill>
  );
};

/** Ciel de flèches (essai Veo V7-b, à partir de 2 s). */
const CielFleches: React.FC<{ duree: number }> = ({ duree }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <Video src={staticFile(`${C}/V7-essai-b.mp4`)} trimBefore={2 * fps} playbackRate={Math.min(1, Math.max(0.6, 2 / duree))} volume={0}
        style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(frame, [0, duree * fps], [1.04, 1.1], borne)) }} />
    </AbsoluteFill>
  );
};

// Cadrages de carte.
const V_FRANCE: Vue = { centre: [2.2, 47.4], largeur: 22 };
const V_MANCHE: Vue = { centre: [1.0, 49.6], largeur: 14 };
const V_NORD: Vue = { centre: [1.6, 49.9], largeur: 12 };
// Zooms limités : la carte fait 1344 px de large, au-delà on voit les pixels.
const V_BRETAGNE: Vue = { centre: [-1.2, 48.2], largeur: 13 };
const V_NORMANDIE: Vue = { centre: [1.8, 49.0], largeur: 11 };
const V_SUD: Vue = { centre: [2.6, 45.2], largeur: 10 };

// ============================== ACCROCHE ===================================
{
  const t = repere("Le 19 mai");
  plan("Royaume à genoux", t, img("D9-routiers", { zoom: 1.15, x: 0.3, y: 0.4 }, { zoom: 1.05 }));
  cartouche("19 MAI 1364", t + 0.4, 3.2);
}
plan("Jean le Bon mort", repere("Le roi Jean"), img("D10-mort-jean-le-bon", { zoom: 1.05 }, { zoom: 1.18, x: 0.4, y: 0.45 }));
plan("Charles, 26 ans", repere("et son jeune fils"), perso("D1-reims-sacre", () => "P5-1", { hauteur: 900, cote: "droite", assombrir: 0.4 }));
plan("Reims", repere("Trois jours avant"), img("D1-reims-sacre", { zoom: 1.02 }, { zoom: 1.15, x: 0.3, y: 0.55 }));
plan("La colline", repere("dans un piège"), clip("V1-colline"));
plan("Deux choix", repere("elle n'a que deux choix"), img("D13-attente-chaleur", { zoom: 1.05, x: 0.5 }, { zoom: 1.2, x: 0.6, y: 0.3 }));
plan("Une troisième voie", repere("Celui qui va trouver"), img("D14-conseil", { zoom: 1.05 }, { zoom: 1.25, x: 0.5, y: 0.45 }));
plan("Le plus laid", repere("On dit même"), perso("D14-conseil", (t) => (t < 2.6 ? "P2-1" : "P2-3"), { hauteur: 640, cote: "droite", assombrir: 0.45 }));
nom("BERTRAND DU GUESCLIN", "Chevalier breton", repere("Il s'appelle") + 0.4, 4.2, "gauche");
plan("Une phrase", repere("On lui prête"), img("D5-tournoi-rennes", { zoom: 1.25, x: 0.25, y: 0.45 }, { zoom: 1.1, x: 0.3, y: 0.5 }, 0.15));
plan("Première victoire", repere("et ce jour-là"), img("D22-sacre-charles-v", { zoom: 1.05 }, { zoom: 1.25, x: 0.52, y: 0.3 }));
const COUPURE = fin("de son règne") + 0.3;

// =============================== L'HOMME ===================================
{
  const t = repere("Bertrand naît");
  plan("Carte : Dinan", t - 0.2, () => (
    <CarteFrance vues={[{ t: 0, vue: V_FRANCE }, { t: 2.2, vue: V_BRETAGNE }]}
      calques={[{ type: "lieu", nom: "Dinan", a: 1.2, cote: "d", important: true }, { type: "lieu", nom: "Rennes", a: 2.4, cote: "d" }]} />
  ));
  cartouche("BRETAGNE — VERS 1320", t + 0.5);
}
plan("L'enfant laid", repere("Un chroniqueur"), perso("D3-manoir-enfant", () => "P3-1", { hauteur: 880, cote: "droite", assombrir: 0.4 }));
plan("La honte", repere("On dit que ses propres"), img("D3-manoir-enfant", { zoom: 1.0 }, { zoom: 1.2, x: 0.25, y: 0.55 }));
plan("Chef de bande", repere("Alors l'enfant se bat"), img("D4-bande-enfants", { zoom: 1.05 }, { zoom: 1.22, x: 0.3, y: 0.45 }));
{
  const t = repere("en tournoi");
  plan("Tournoi de Rennes", t - 0.4, img("D5-tournoi-rennes-v2", { zoom: 1.05 }, { zoom: 1.15, x: 0.4 }));
  cartouche("RENNES — TOURNOI", t + 0.2);
}
plan("Sans dire son nom", repere("entre en lice"), img("D5-tournoi-rennes", { zoom: 1.1, x: 0.4 }, { zoom: 1.3, x: 0.3, y: 0.45 }));
plan("Il renverse tout (V6)", repere("Il renverse"), clip("V6-tournoi", 0.75));
{
  const t = repere("C'est à ce garçon");
  const t0 = PHRASE[0].debut - 0.6;
  plan("Le garçon", t, perso("D5-tournoi-rennes", () => "P4-1", { hauteur: 800, cote: "droite", assombrir: 0.5 }));
  const citation = PHRASE.map((m, i) => ({
    mot: (i === 0 ? "« " : "") + m.mot + (i === PHRASE.length - 1 ? " »" : ""),
    debut: m.debut - t0,
    fin: m.fin - t0,
  }));
  const bascule = PHRASE.find((m) => m.mot === "mais")!.debut - t0;
  plan("LA PHRASE", t0, (d) => <ScenePhrase duree={d} fond={`${S}/D5-tournoi-rennes.png`} citation={citation} bascule={bascule} />);
}
plan("Guerres de Bretagne", repere("Pendant les vingt années"), img("D6-embuscade-nuit", { zoom: 1.05, x: 0.6 }, { zoom: 1.2, x: 0.35, y: 0.5 }));
plan("Les ruses", repere("Il préfère"), perso("D6-embuscade-nuit", () => "P1-2", { hauteur: 920, cote: "droite", assombrir: 0.55 }));
plan("Sans gloire", repere("Une façon de faire"), img("D6-embuscade-nuit", { zoom: 1.2, x: 0.75, y: 0.45 }, { zoom: 1.35, x: 0.75, y: 0.4 }));

// ========================== UN ROYAUME À GENOUX ============================
{
  const t = repere("Le siècle qui voit");
  const t1328 = repere("En 1328");
  const tRefus = repere("Mais les grands");
  const tNeuf = repere("Neuf ans plus tard");
  const r = (x: number) => x - t;
  plan("Carte : France et Angleterre", t, () => (
    <CarteFrance vues={[{ t: 0, vue: V_FRANCE }, { t: r(t1328), vue: V_FRANCE }, { t: r(t1328) + 2, vue: V_MANCHE }]}
      calques={[
        { type: "texte", texte: "ROYAUME DE FRANCE", position: [2.4, 46.6], a: 0.6, taille: 46 },
        { type: "texte", texte: "ANGLETERRE", position: [-1.2, 52.0], a: r(t1328) + 0.4, taille: 40 },
        { type: "lieu", nom: "Londres", a: r(t1328) + 0.8, cote: "h" },
        { type: "lieu", nom: "Paris", a: r(tRefus), cote: "d" },
        { type: "fleche", points: [[-0.13, 51.4], [0.6, 50.4], [1.8, 49.4], [2.3, 49.0]], a: r(tNeuf), duree: 1.8 },
      ]} />
  ));
  cartouche("1328", t1328 + 0.2, 3);
  cartouche("1337 — LA GUERRE DE CENT ANS", repere("C'est le début") + 0.2, 3.6);
}
{
  const t = repere("En 1346");
  plan("Crécy : les archers (V7)", t, clip("V7-crecy-tension", 1, 0, 8));
  cartouche("CRÉCY — 1346", t + 0.3, 3);
  plan("Crécy : la volée", repere("par les archers") - 0.1, (d) => <CielFleches duree={d} />, 0.1);
}
plan("Carte : Calais", repere("L'année suivante"), () => (
  <CarteFrance vues={[{ t: 0, vue: V_NORD }]} calques={[
    { type: "lieu", nom: "Crécy", a: 0, cote: "d" },
    { type: "lieu", nom: "Calais", a: 0.6, cote: "d", important: true },
    { type: "zone", points: CALAIS_ANGLAIS, a: 1.0, couleur: couleurs.rougeFrance },
  ]} />
));
{
  const t = repere("Et en 1356");
  plan("Poitiers : le roi captif", t, img("D8-poitiers-roi-captif", { zoom: 1.05 }, { zoom: 1.25, x: 0.4, y: 0.4 }));
  cartouche("POITIERS — 1356", t + 0.3, 3);
}
plan("Jean le Bon prisonnier", repere("Le roi Jean le Bon lui-même") + 0.8, perso("D8-poitiers-roi-captif", () => "P8-1", { hauteur: 760, cote: "gauche", assombrir: 0.5 }));
{
  const t = repere("Pour le libérer");
  plan("Carte : Brétigny", t - 0.2, () => (
    <CarteFrance vues={[{ t: 0, vue: V_FRANCE }]} calques={[
      { type: "zone", points: BRETIGNY, a: 0.6, duree: 1.6, legende: "AUX ANGLAIS", position: [1.0, 44.4] },
      { type: "zone", points: CALAIS_ANGLAIS, a: 0.6, duree: 1.6 },
      { type: "lieu", nom: "Paris", a: 0, cote: "d" },
      { type: "lieu", nom: "Bordeaux", a: 1.4, cote: "g" },
      { type: "lieu", nom: "Poitiers", a: 1.4, cote: "d" },
    ]} />
  ));
  cartouche("TRAITÉ DE BRÉTIGNY — 1360", t + 0.6, 3.6);
}
plan("Le royaume ruiné", repere("Le royaume est ruiné"), img("D9-routiers", { zoom: 1.05, x: 0.6 }, { zoom: 1.22, x: 0.3, y: 0.4 }));
{
  const t = repere("Charles le Mauvais");
  plan("Charles le Mauvais", t - 0.5, perso("D11-armee-navarre", () => "P8-2", { hauteur: 800, cote: "droite", assombrir: 0.55 }));
  nom("CHARLES LE MAUVAIS", "Roi de Navarre", t + 0.3, 4.2, "gauche");
}
{
  const t = repere("Le 8 avril");
  plan("Mort de Jean le Bon", t, img("D10-mort-jean-le-bon", { zoom: 1.2, x: 0.35, y: 0.5 }, { zoom: 1.05 }));
  cartouche("LONDRES — 8 AVRIL 1364", t + 0.3, 3.4);
}
{
  const t = repere("Son fils");
  plan("Charles devient roi", t, perso("D10-mort-jean-le-bon", (x) => (x < 2.5 ? "P5-1" : "P5-3"), { hauteur: 900, cote: "droite", assombrir: 0.55 }));
  nom("CHARLES V", "Roi de France, 26 ans", t + 0.4, 4, "gauche");
}
plan("L'armée de Navarre", repere("et le roi de Navarre rassemble"), img("D11-armee-navarre", { zoom: 1.05 }, { zoom: 1.2, x: 0.55, y: 0.4 }));
{
  const t = repere("Leur chef");
  plan("Le captal de Buch", t, perso("D11-armee-navarre", (x) => (x < 3 ? "P6-1" : "P7-1"), { hauteur: 880, cote: "droite", assombrir: 0.5 }));
  nom("JEAN DE GRAILLY", "Captal de Buch", repere("Jean de") + 0.2, 4.2, "gauche");
}
plan("Le roi confie son armée", repere("Pour lui faire face"), img("D12-roi-confie-armee", { zoom: 1.05 }, { zoom: 1.25, x: 0.5, y: 0.4 }));

// ========================== LE PIÈGE DE LA COLLINE =========================
{
  const t = repere("Le 16 mai");
  plan("Carte : Cocherel", t - 0.2, () => (
    <CarteFrance vues={[{ t: 0, vue: V_FRANCE }, { t: 2, vue: V_NORMANDIE }]} calques={[
      { type: "lieu", nom: "Paris", a: 0, cote: "d" },
      { type: "lieu", nom: "Reims", a: 0, cote: "d" },
      { type: "lieu", nom: "Évreux", a: 2.6, cote: "g" },
      { type: "lieu", nom: "Cocherel", a: 2.2, cote: "h", important: true },
    ]} />
  ));
  cartouche("COCHEREL — 16 MAI 1364", t + 2.4, 3.6);
}
// Un seul zoom progressif, du pied de la colline jusqu'aux rangs anglais.
plan("La colline et les archers", repere("a choisi son terrain"), img("D2-colline-cocherel", { zoom: 1.02, x: 0.5, y: 0.6 }, { zoom: 1.7, x: 0.62, y: 0.24 }));
plan("Ne pas bouger", repere("Et il n'a qu'un ordre"), perso("D2-colline-cocherel", () => "P7-1", { hauteur: 780, cote: "gauche", assombrir: 0.5 }));
plan("Crécy, Poitiers", repere("connaît l'histoire") - 1.2, img("D8-poitiers-roi-captif", { zoom: 1.2, x: 0.5 }, { zoom: 1.1 }, 0.35));
// D34 : la déroute de Crécy (cadre blanc retiré du fichier), zoom lent vers les archers.
plan("Crécy : la déroute", repere("chevaliers français ont chargé") - 0.1, img("D34-crecy-deroute", { zoom: 1.03, x: 0.5, y: 0.55 }, { zoom: 1.3, x: 0.62, y: 0.3 }));
plan("La pente", repere("Monter cette pente"), img("D2-colline-cocherel", { zoom: 1.2, x: 0.4, y: 0.85 }, { zoom: 1.3, x: 0.55, y: 0.3 }));
plan("Du Guesclin le sait", repere("le sait aussi") - 1, perso("D13-attente-chaleur", (x) => (x < 2.5 ? "P2-1" : "P2-4"), { hauteur: 640, cote: "droite", assombrir: 0.5 }));
plan("Les hommes s'épuisent", repere("Le temps joue"), img("D13-attente-chaleur", { zoom: 1.05, x: 0.3 }, { zoom: 1.25, x: 0.75, y: 0.45 }));
// Provisoire en attendant D31 (Charles le Mauvais se réjouit) et D32 (les deux armées face à face).
plan("Le roi de Navarre se réjouit", repere("le roi de Navarre aura gagné"), img("D31-navarre-rejouit", { zoom: 1.05 }, { zoom: 1.28, x: 0.55, y: 0.35 }));
plan("Face à face", repere("Les heures passent"), img("D32-armees-face-a-face", { zoom: 1.03 }, { zoom: 1.15, x: 0.5, y: 0.45 }));

// ================================ L'IDÉE ===================================
plan("La question", repere("C'est là que"), perso("D14-conseil", (x) => (x < 3 ? "P2-1" : "P2-2"), { hauteur: 640, cote: "gauche", assombrir: 0.5 }));
plan("Comment les faire descendre", repere("Pas comment"), img("D14-conseil", { zoom: 1.15, x: 0.5, y: 0.5 }, { zoom: 1.6, x: 0.5, y: 0.82 }));
plan("Faisons-leur croire", repere("Sa question tient"), img("D14-conseil", { zoom: 1.05 }, { zoom: 1.2, x: 0.5, y: 0.35 }));

// ================================ LA RUSE ==================================
// La fausse retraite : le clip dès « L'armée française lance », ralenti à 0,75.
plan("La fausse retraite", repere("L'armée française lance"), clip("V2-fausse-retraite", 0.75));
plan("Le captal hésite", repere("Sur la colline"), perso("D15-fausse-retraite", () => "P7-1", { hauteur: 780, cote: "gauche", assombrir: 0.5 }));
{
  const t = repere("Mais l'un de ses capitaines");
  plan("John Jouel", t, perso("D16-jouel-descend", () => "P7-2", { hauteur: 780, cote: "droite", assombrir: 0.5 }));
  nom("JOHN JOUEL", "Capitaine anglais", t + 1.4, 3.6, "gauche");
}
plan("La poursuite", repere("lance ses hommes"), clip("V3-descente"));
plan("Le captal descend", repere("ne peut pas laisser"), img("D16-jouel-descend", { zoom: 1.6, x: 0.32, y: 0.3 }, { zoom: 1.2, x: 0.4, y: 0.4 }));
plan("Exactement", repere("Et c'est exactement"), perso("D17-volte-face", () => "P2-3", { hauteur: 640, cote: "droite", assombrir: 0.5 }));
// V8 : seules les 3 premières secondes sont propres (un visage se déforme ensuite).
plan("Volte-face (V8)", repere("font volte-face"), clip("V8-volte-face", 0.5));
plan("La mêlée", repere("La mêlée"), (d) => <SceneMelee duree={d} src={`${S}/D19-melee.png`} chocs={[0.3, 1.2, 2.4]} />);
// V9 : on saute l'attente et la haie qui éclate, on garde la charge vers la caméra.
plan("La réserve surgit (V9)", repere("une partie de l'armée"), clip("V9-reserve-charge", undefined, 3.3, 4.7));
plan("La mission", repere("avait préparé son coup") - 0.8, img("D33-reserve-ordre", { zoom: 1.05 }, { zoom: 1.22, x: 0.5, y: 0.45 }));
plan("Capturer le captal", repere("Capturer"), perso("D19-melee", () => "P6-1", { hauteur: 880, cote: "centre", assombrir: 0.6 }));
plan("Le captal prisonnier", repere("est donc fait prisonnier") - 1.2, img("D20-captal-capture", { zoom: 1.05 }, { zoom: 1.22, x: 0.45, y: 0.45 }));
plan("Après la bataille", repere("mortellement blessé") - 1, img("D21-apres-bataille", { zoom: 1.2, x: 0.6, y: 0.75 }, { zoom: 1.05 }));
plan("Victoire", repere("La victoire française"), img("D21-apres-bataille", { zoom: 1.05 }, { zoom: 1.15, x: 0.5, y: 0.3 }));

// ========================= CE QUE ÇA A CHANGÉ ==============================
{
  const t = repere("Trois jours plus tard");
  // V10 : on commence à 3 s pour que la couronne soit posée à la fin du plan.
  plan("Le sacre (V10)", t, clip("V10-sacre", 1, 3, 5));
  cartouche("REIMS — 19 MAI 1364", t + 0.4, 3.6);
}
plan("Une victoire", repere("Il commence son règne"), perso("D22-sacre-charles-v", () => "P5-1", { hauteur: 900, cote: "gauche", assombrir: 0.5 }));
{
  const t = repere("Il couvre");
  plan("Le connétable", t, img("D23-connetable", { zoom: 1.05 }, { zoom: 1.25, x: 0.55, y: 0.45 }));
  nom("CONNÉTABLE DE FRANCE", "Bertrand du Guesclin, 1370", repere("connétable") + 0.2, 4, "gauche");
}
plan("Aussi haut", repere("Jamais un homme"), perso("D23-connetable", () => "P2-2", { hauteur: 640, cote: "droite", assombrir: 0.5 }));
plan("La reconquête", repere("Avec lui"), img("D24-reconquete", { zoom: 1.05 }, { zoom: 1.25, x: 0.35, y: 0.45 }));
{
  const t = repere("En quelques années");
  plan("Carte : les Anglais reculent", t - 0.3, () => (
    <CarteFrance vues={[{ t: 0, vue: V_FRANCE }]} calques={[
      { type: "zone", points: BRETIGNY, a: 0, duree: 0.01, disparait: 1.4 },
      { type: "zone", points: CALAIS_ANGLAIS, a: 0, duree: 0.01 },
      { type: "lieu", nom: "Paris", a: 0, cote: "d" },
      { type: "lieu", nom: "Bordeaux", a: 0, cote: "g" },
    ]} />
  ));
}

// ========================= LA FIN, PARMI LES ROIS ==========================
{
  const t = repere("En juillet 1380");
  plan("Carte : Châteauneuf", t - 0.2, () => (
    <CarteFrance vues={[{ t: 0, vue: V_FRANCE }, { t: 2, vue: V_SUD }]} calques={[
      { type: "lieu", nom: "Châteauneuf-de-Randon", a: 1.6, cote: "d", important: true },
    ]} />
  ));
  cartouche("CHÂTEAUNEUF-DE-RANDON — 1380", repere("à Châteauneuf") - 0.3, 3.6);
}
plan("Le siège", repere("Il tombe malade") - 1.5, img("D25-chateauneuf", { zoom: 1.05 }, { zoom: 1.25, x: 0.3, y: 0.3 }));
plan("Des honneurs", repere("Alors commence"), img("D25-chateauneuf", { zoom: 1.25, x: 0.3, y: 0.3 }, { zoom: 1.35, x: 0.25, y: 0.25 }, 0.3));
// Le clip des clés tient tout le passage, ralenti à 0,55 (pas d'image fixe derrière).
plan("Les clés", repere("La tradition raconte"), clip("V4-cles", 0.55));
// Ensuite on revient à la forteresse, pas au cercueil (le clip vient d'y passer).
plan("Au chevalier de renom", repere("se rendait pas"), img("D25-chateauneuf", { zoom: 1.5, x: 0.25, y: 0.22 }, { zoom: 1.35, x: 0.28, y: 0.25 }, 0.25));
plan("Le cortège", repere("Ensuite le roi"), img("D27-cortege", { zoom: 1.05, x: 0.4 }, { zoom: 1.22, x: 0.45, y: 0.5 }));
cartouche("VERS SAINT-DENIS — 1380", repere("à Saint-Denis") + 0.2, 3.4);
plan("Réservé aux rois", repere("Cet honneur"), img("D27-cortege", { zoom: 1.3, x: 0.45, y: 0.5 }, { zoom: 1.5, x: 0.4, y: 0.45 }));
plan("Carte : Dinan et Saint-Denis", repere("Son corps"), () => (
  <CarteFrance vues={[{ t: 0, vue: { centre: [0.2, 48.6], largeur: 10 } }]} calques={[
    { type: "lieu", nom: "Dinan", a: 0.9, cote: "h", important: true },
    { type: "lieu", nom: "Saint-Denis", a: 2.4, cote: "h", important: true },
  ]} />
));
plan("Charles meurt", repere("Deux mois plus tard"), perso("D28-saint-denis-gisant", () => "P5-3", { hauteur: 900, cote: "droite", assombrir: 0.65 }));
plan("Côte à côte", repere("Le roi et son chevalier"), img("D28-saint-denis-gisant", { zoom: 1.1, x: 0.5, y: 0.5 }, { zoom: 1.4, x: 0.58, y: 0.55 }));
{
  const t = repere("Et son souvenir");
  const tJeune = repere("une jeune fille");
  plan("Carte : 1429", t, () => (
    <CarteFrance vues={[{ t: 0, vue: { centre: [3.2, 48.4], largeur: 12 } }]} calques={[
      { type: "lieu", nom: "Domrémy", a: tJeune - t + 0.6, cote: "d", important: true },
      { type: "lieu", nom: "Orléans", a: tJeune - t + 2.2, cote: "g" },
      { type: "fleche", points: [[5.68, 48.44], [4.2, 48.0], [2.0, 47.9]], a: tJeune - t + 1.2, duree: 2, couleur: couleurs.bleuFrance },
    ]} />
  ));
  cartouche("1429", tJeune, 3);
  const tE = repere("Elle s'appelle");
  plan("Jeanne d'Arc", tE - 0.2, perso("D29-jeanne-anneau", () => "P9-2", { hauteur: 820, cote: "droite", assombrir: 0.5 }));
  nom("JEANNE D'ARC", "La Pucelle d'Orléans", tE + 0.2, 3.6, "gauche");
}
plan("Jeanne envoie l'anneau", repere("Et parmi ses premiers"), img("D29-jeanne-anneau", { zoom: 1.05 }, { zoom: 1.3, x: 0.45, y: 0.55 }));
plan("L'anneau", repere("à une vieille dame"), img("D30-anneau-veuve-v2", { zoom: 1.1, x: 0.45, y: 0.45 }, { zoom: 1.4, x: 0.42, y: 0.4 }));

// ================================ SORTIE ===================================
plan("Saint-Denis (V5 animée)", repere("Aujourd'hui encore"), (d) => <SceneSaintDenis duree={d} fond={`${S}/D28-saint-denis-gisant.png`} />);
plan("Parmi les rois", repere("Celui qu'on disait"), perso("D28-saint-denis-gisant", () => "P1-1", { hauteur: 920, cote: "droite", assombrir: 0.55 }));
plan("Aimé des dames", repere("Jamais il n'a été"), img("D5-tournoi-rennes", { zoom: 1.2, x: 0.35, y: 0.3 }, { zoom: 1.35, x: 0.3, y: 0.25 }));
plan("Il a tenu parole", repere("mais il a tenu"), perso("D23-connetable", () => "P2-1", { hauteur: 640, cote: "droite", assombrir: 0.6 }));
const FIN_VOIX = fin("abonnez-vous") + 0.6;
plan("Fin", repere("Si vous voulez"), (d) => <EcranFin duree={d} fond={`${S}/D2-colline-cocherel.png`} />, 0.8);

// ---------------------------------------------------------------------------
const video = (t: number) => DEBUT + t + (t >= COUPURE ? GENERIQUE : 0);
export const DUREE_TOTALE = video(FIN_VOIX) + FIN_ECRAN;

// ---------------------------------------------------------------------------
// Musique : −31 LUFS sous la voix, −18 LUFS sans voix.
// ---------------------------------------------------------------------------
const M = `${D}/musique`;
const niveaux = (lufs: number) => ({ sousVoix: gain(lufs, -31), seule: gain(lufs, -18) });
const pistes: Piste[] = (() => {
  const r = creerReperes(mots);
  const royaume = video(r.repere("Le siècle qui voit"));
  const cocherel = video(r.repere("Le 16 mai"));
  const sacre = video(r.repere("Trois jours plus tard"));
  return [
    // Accroche et enfance : The Mountain, montée douce.
    { nom: "Triumph (The Mountain)", src: `${M}/the-mountain-triumph.mp3`, debut: 0, fin: royaume + 2, fonduEntree: 1, fonduSortie: 3, ...niveaux(-12.2) },
    // Le royaume à genoux : Final Boss (Myuu), sombre.
    { nom: "Final Boss (Myuu)", src: `${M}/myuu-final-boss.mp3`, debut: royaume - 1, fin: cocherel + 1.5, fonduEntree: 3, fonduSortie: 3, ...niveaux(-11.6) },
    // Cocherel : le piège, la ruse, la bataille.
    { nom: "Fantasy Adventure Trailer", src: `${M}/fantasy-adventure-trailer.mp3`, debut: cocherel - 0.5, fin: sacre + 1, depuis: 3, fonduEntree: 2.5, fonduSortie: 3, ...niveaux(-8.1) },
    // Le sacre, les honneurs, la fin.
    { nom: "Triumphant (long)", src: `${M}/triumphant-long.mp3`, debut: sacre - 0.5, fin: Math.min(DUREE_TOTALE, sacre - 0.5 + 139.5), fonduEntree: 2, fonduSortie: 4, ...niveaux(-12.3),
      // 6:54 à 6:59 : musique un peu plus basse (−4 dB) pour mieux entendre la voix.
      creux: [{ de: 414, a: 419, facteur: 0.63 }] },
  ];
})();
const parole = creerParole(mots.map((m) => ({ debut: video(m.debut), fin: video(m.fin) })));

export const Cocherel: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);
  const plansVideo = plans.map((p, i) => ({ ...p, debutV: video(p.debut), finV: i + 1 < plans.length ? video(plans[i + 1].debut) : DUREE_TOTALE }));
  const finAccroche = video(COUPURE - 0.0001);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      {plansVideo.map((p, i) => {
        const coupeAuGenerique = p.debutV < finAccroche && p.finV > finAccroche;
        const finReelle = coupeAuGenerique ? finAccroche + FONDU : p.finV + FONDU;
        const duree = finReelle - p.debutV;
        return (
          <Sequence key={i} name={p.nom} from={f(p.debutV)} durationInFrames={Math.max(1, f(duree))}>
            <Fondu actif={i > 0} duree={p.fondu ?? FONDU}>{p.rendu(duree)}</Fondu>
          </Sequence>
        );
      })}
      <Sequence name="Générique" from={f(finAccroche)} durationInFrames={f(GENERIQUE + FONDU)}>
        <Fondu actif duree={0.4}><Generique duree={GENERIQUE} /></Fondu>
      </Sequence>
      {incrustations.map((x, i) => (
        <Sequence key={`i${i}`} name={x.nom} from={f(video(x.debut))} durationInFrames={f(x.duree)}>{x.rendu(x.duree)}</Sequence>
      ))}
      <Vignettage />
      <Grain />
      <Musique pistes={pistes} parole={parole} />
      <Sequence name="Voix (accroche)" from={f(DEBUT)} durationInFrames={f(COUPURE)}>
        <Audio src={staticFile(`${D}/voix/voix-cocherel.wav`)} />
      </Sequence>
      <Sequence name="Voix (suite)" from={f(DEBUT + COUPURE + GENERIQUE)}>
        <Audio src={staticFile(`${D}/voix/voix-cocherel.wav`)} trimBefore={f(COUPURE)} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Fondu: React.FC<{ actif: boolean; duree: number; children: React.ReactNode }> = ({ actif, duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: actif ? interpolate(frame, [0, duree * fps], [0, 1], borne) : 1 }}>{children}</AbsoluteFill>;
};
