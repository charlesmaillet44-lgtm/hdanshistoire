import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Grain, Poussiere, Vignettage } from "../charte/Ambiance";
import { Carte, type Calque, type LonLat } from "../charte/Carte";
import { PlanClip, PlanImage, Traversee, useSecousse } from "../charte/Plans";
import { creerReperes } from "../charte/reperes";
import { creerParole, gain, Musique, type Piste } from "../charte/Musique";
import { Cartouche, Compteur, NomPersonnage, type Mot } from "../charte/Textes";
import { borne, chargerPolices, couleurs } from "../charte/theme";
import { mots } from "./mots-v5";
import { EcranFin, Generique, SceneBuste, SceneCitation, SceneGalerie, SceneKoenig, ScenePhrase, SceneSoldats } from "./scenes";

chargerPolices();

const D = "bir-hakeim";
const S = `${D}/scenes`;
const C = `${D}/clips`;
const PERS = `${D}/personnages`;
const ROMMEL = { dossier: `${PERS}/rommel`, ratio: 336 / 354 };
const DEGAULLE = { dossier: `${PERS}/degaulle`, ratio: 441 / 667 };
const TRAVERS = { dossier: `${PERS}/travers`, ratio: 543 / 673 };

// ---------------------------------------------------------------------------
// Temps de la vidéo : la voix commence après DEBUT secondes, et un générique de
// GENERIQUE secondes est inséré après l'accroche (la voix est coupée en deux).
// ---------------------------------------------------------------------------
const DEBUT = 0.6;
const GENERIQUE = 4.5;
const FIN_ECRAN = 18; // écran de fin après la dernière phrase
const FONDU = 0.35;

const { repere, fin, extrait } = creerReperes(mots);

type Plan = { debut: number; rendu: (duree: number) => React.ReactNode; nom: string; fondu?: number };
type Incrustation = { debut: number; duree: number; rendu: (duree: number) => React.ReactNode; nom: string };

const BH: LonLat = [23.48, 31.6];
const plans: Plan[] = [];
const incrustations: Incrustation[] = [];
const plan = (nom: string, debut: number, rendu: Plan["rendu"], fondu?: number) =>
  plans.push({ nom, debut, rendu, fondu });
const incruster = (nom: string, debut: number, duree: number, rendu: Incrustation["rendu"]) =>
  incrustations.push({ nom, debut, duree, rendu });
const cartouche = (texte: string, debut: number, duree = 3.4) =>
  incruster(`Cartouche ${texte}`, debut, duree, (d) => <Cartouche texte={texte} duree={d} />);
const compteur = (valeur: number, legende: string, debut: number, duree: number, couleur?: string) =>
  incruster(`Compteur ${legende}`, debut, duree, (d) => <Disparition duree={d}><AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}><Compteur valeur={valeur} legende={legende} couleur={couleur} /></AbsoluteFill></Disparition>);
const nom = (n: string, role: string, debut: number, duree = 4, cote: "gauche" | "droite" = "gauche") =>
  incruster(`Nom ${n}`, debut, duree, (d) => <Disparition duree={d}><NomPersonnage nom={n} role={role} cote={cote} /></Disparition>);

/** Fait disparaître une incrustation en fondu à la fin de sa durée. */
const Disparition: React.FC<{ duree: number; children: React.ReactNode }> = ({ duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [(duree - 0.5) * fps, duree * fps], [1, 0], borne) }}>{children}</AbsoluteFill>;
};

/** Explosions : décor bombardé, avions qui traversent, secousses. */
const SceneBombardement: React.FC<{ duree: number }> = ({ duree }) => {
  const secousse = useSecousse([0.9, 1.7, 2.6, 3.8]);
  return (
    <AbsoluteFill style={{ translate: secousse }}>
      <PlanImage src={`${S}/D10b-explosions-position.jpg`} duree={duree} de={{ zoom: 1.12 }} a={{ zoom: 1.2, y: 0.6 }} />
      <Traversee src={`${S}/D10a-avions.png`} duree={Math.min(duree, 3.2)} de={[-500, -420]} a={[900, 380]} largeur={1300} echelleDe={0.7} echelleA={1.25} />
      <Poussiere nombre={50} vent={1.2} />
    </AbsoluteFill>
  );
};

/** Plan qui secoue (combats de nuit). */
const SceneSecouee: React.FC<{ duree: number; src: string; chocs: number[] }> = ({ duree, src, chocs }) => {
  const secousse = useSecousse(chocs, 10);
  return (
    <AbsoluteFill style={{ translate: secousse }}>
      <PlanImage src={src} duree={duree} de={{ zoom: 1.08 }} a={{ zoom: 1.22, x: 0.4, y: 0.55 }} />
    </AbsoluteFill>
  );
};

// Cadrages de carte réutilisés.
const VUE_AFRIQUE = { centre: [24, 31.2] as LonLat, largeur: 26 };
const VUE_CYRENAIQUE = { centre: [23.6, 31.9] as LonLat, largeur: 5.5 };
const VUE_FORT = { centre: [23.45, 31.62] as LonLat, largeur: 1.6 };

// ============================== ACCROCHE ===================================
plan("Métro Bir-Hakeim", repere("Chaque jour"), (d) => <PlanClip src={`${C}/V1.mp4`} duree={d} />);
cartouche("PARIS — STATION BIR-HAKEIM", repere("au pied de la tour Eiffel"));
plan("Le fort", repere("c'est un point perdu"), (d) => <PlanClip src={`${D}/E-clip-fort.mp4`} duree={d} />);
cartouche("BIR HAKEIM — LIBYE", repere("un ancien carrefour"));
{
  const t = repere("En 1942 3700");
  const t2 = repere("tenu tête pendant") + 0.6;
  plan("3 700 Français", t, (d) => <PlanImage src={`${D}/C-decor-fort.jpg`} duree={d} de={{ zoom: 1.08 }} a={{ zoom: 1.16 }} assombrir={0.55} />);
  compteur(3700, "FRANÇAIS LIBRES", t + 0.3, t2 - t - 0.2);
  compteur(16, "JOURS", t2, 2.6, couleurs.braise);
}
plan("Les chars de Rommel", repere("le corps blindé") - 0.9, (d) => <PlanImage src={`${S}/D7-chars-italiens.jpg`} duree={d} de={{ zoom: 1.05, x: 0.3 }} a={{ zoom: 1.2, x: 0.7 }} />);
{
  const t = repere("allemand de Rommel") + 0.3;
  plan("Rommel", t, (d) => <SceneBuste duree={d} fond={`${S}/D7-chars-italiens.jpg`} {...ROMMEL} expression={() => "1"} largeur={700} cote="droite" />);
  nom("ERWIN ROMMEL", "« Le Renard du désert »", t + 0.4, 4, "gauche");
}
plan("Sous les bombes", repere("sous les bombes"), (d) => <SceneBombardement duree={d} />);
plan("Le message", repere("Et au moment où tout semblait fini"), (d) => <PlanImage src={`${S}/D15-radio.jpg`} duree={d} de={{ zoom: 1.2 }} a={{ zoom: 1.45, x: 0.6, y: 0.55 }} assombrir={0.1} />);
const COUPURE = fin("la force de tenir") + 0.25; // fin de l'accroche : générique

// ============================== KOENIG =====================================
{
  const t = repere("Cette phrase était adressée");
  plan("Koenig", t, (d) => <SceneKoenig duree={d} expression={() => "1"} />);
  nom("PIERRE KOENIG", "Général de brigade · 1re brigade française libre", repere("Pierre Koenig"), 4.2);
}
{
  const t = repere("Au printemps 40");
  plan("Narvik", t, (d) => <PlanImage src={`${S}/D2-narvik.jpg`} duree={d} de={{ zoom: 1.05, x: 0.6 }} a={{ zoom: 1.18, x: 0.75, y: 0.4 }} />);
  cartouche("NARVIK — NORVÈGE, 1940", t + 0.4);
}
{
  const t = repere("Mais pendant ce temps");
  plan("Exode", t, (d) => <PlanImage src={`${S}/D3-exode-1940.jpg`} duree={d} de={{ zoom: 1.2, x: 0.75, y: 0.6 }} a={{ zoom: 1.05 }} />);
  cartouche("FRANCE — JUIN 1940", t + 0.3);
}
plan("Le choix de Koenig", repere("un choix à faire") - 1, (d) => <SceneKoenig duree={d} expression={() => "2"} cote="gauche" />);
{
  const t = repere("Charles de Gaulle");
  plan("De Gaulle à la BBC", t - 0.4, (d) => <PlanImage src={`${S}/D4-micro-bbc.jpg`} duree={d} de={{ zoom: 1.25, x: 0.5, y: 0.4 }} a={{ zoom: 1.08 }} />);
  nom("CHARLES DE GAULLE", "Chef de la France libre", t + 0.2, 4.2, "droite");
  cartouche("LONDRES — JUIN 1940", repere("Ce sera Londres"));
}
plan("Le prix", repere("pour le régime de Vichy"), (d) => <SceneKoenig duree={d} expression={(t) => (t < 1.2 ? "2" : "4")} />);
plan("La brigade", repere("En 1942 devenu général"), (d) => <PlanImage src={`${S}/D5-colonne-brigade.jpg`} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.65, y: 0.55 }} />);
plan("Les Alliés doutent", repere("Car beaucoup en doutent"), (d) => <PlanImage src={`${S}/D21-allies-doutent.jpg`} duree={d} de={{ zoom: 1.2, x: 0.35, y: 0.45 }} a={{ zoom: 1.08, x: 0.55, y: 0.5 }} />);

// ========================== LE PIÈGE DU DÉSERT =============================
{
  const t = repere("Début 1942");
  const tRommel = repere("De l'autre");
  const tCanal = repere("Si le canal tombe");
  const tFin = repere("Les Britanniques ont construit");
  const r = (x: number) => x - t;
  const calques: Calque[] = [
    { type: "texte", texte: "MÉDITERRANÉE", position: [21, 34.2], a: 0.2, taille: 46 },
    { type: "texte", texte: "LIBYE", position: [19, 28.8], a: 0.4 },
    { type: "texte", texte: "ÉGYPTE", position: [29.5, 27.8], a: 0.6 },
    { type: "lieu", nom: "Tripoli", a: 0.3 },
    { type: "lieu", nom: "Benghazi", a: 0.4 },
    { type: "lieu", nom: "Tobrouk", a: 0.5, cote: "h" },
    { type: "lieu", nom: "Alexandrie", a: 0.8, cote: "h" },
    { type: "lieu", nom: "Le Caire", a: 0.9, cote: "b" },
    { type: "lieu", nom: "Suez", a: r(tCanal), cote: "d", important: true },
    { type: "fleche", points: [[13.5, 32.2], [17.5, 30.4], [20.6, 31.4], [23, 31.6]], a: r(tRommel) + 0.4, duree: 2 },
    { type: "fleche", points: [[29.6, 30.6], [27.5, 31.0], [25.2, 31.3]], a: 1.2, duree: 1.4, couleur: couleurs.bleuFrance },
    { type: "anneau", centre: [32.4, 30.6], rayon: 0.9, a: r(tCanal) + 0.3, duree: 1.2 },
  ];
  plan("Carte Afrique du Nord", t, (d) => (
    <Carte vues={[{ t: 0, vue: VUE_AFRIQUE }, { t: r(tCanal), vue: VUE_AFRIQUE }, { t: r(tCanal) + 1.5, vue: { centre: [28.5, 30.6], largeur: 15 } }]} calques={calques} />
  ));
  // Ligne de Gazala
  const tBout = repere("Tout au bout");
  const tEnvoie = repere("C'est là qu'on envoie");
  plan("Carte ligne de Gazala", tFin, () => (
    <Carte
      vues={[{ t: 0, vue: { centre: [26, 31.3], largeur: 14 } }, { t: 1.6, vue: VUE_CYRENAIQUE }]}
      calques={[
        { type: "lieu", nom: "Tobrouk", a: 0, cote: "h" },
        { type: "lieu", nom: "Gazala", a: 0, cote: "h" },
        { type: "ligne", points: [[23.15, 32.15], [23.3, 31.95], [23.38, 31.8], [23.48, 31.6]], a: 1.6, duree: 1.6, legende: "LIGNE DE GAZALA" },
        { type: "lieu", nom: "Bir Hakeim", a: tBout - tFin + 0.6, cote: "b", important: true },
      ]}
    />
  ));
  plan("Le fort (envoi)", tEnvoie, (d) => <PlanImage src={`${D}/C-decor-fort.jpg`} duree={d} de={{ zoom: 1.0 }} a={{ zoom: 1.12, x: 0.55 }} />);
}
plan("Les hommes de la brigade", repere("ne ressemblent à aucune") - 1.2, (d) => <PlanImage src={`${S}/D22-brigade-koenig.jpg`} duree={d} de={{ zoom: 1.0 }} a={{ zoom: 1.12, x: 0.5, y: 0.45 }} />);
{
  const t = repere("Des légionnaires");
  const tPac = repere("et des Calédoniens") - 1.1;
  const tAfr = repere("soldats d'Afrique");
  const tMar = repere("marins") - 0.6;
  plan("Visages de la brigade", t, (d) => (
    <SceneGalerie
      duree={d}
      fond={`${D}/C-decor-fort.jpg`}
      visages={[
        { src: `${PERS}/brigade1/1.png`, a: 0.1 },
        { src: `${PERS}/brigade2/1.png`, a: tPac - t },
        { src: `${PERS}/brigade2/2.png`, a: tAfr - t },
        { src: `${PERS}/brigade1/2.png`, a: tMar - t },
      ]}
    />
  ));
}
plan("Koenig passe la brigade en revue", repere("Ils ne parlent pas tous"), (d) => <PlanImage src={`${S}/D26-brigade-revue.jpg`} duree={d} de={{ zoom: 1.18, x: 0.3, y: 0.5 }} a={{ zoom: 1.05, x: 0.5, y: 0.5 }} />);
plan("Ils creusent", repere("Pendant trois mois"), (d) => <PlanImage src={`${S}/D6-creusement.jpg`} duree={d} de={{ zoom: 1.25, x: 0.25 }} a={{ zoom: 1.25, x: 0.78 }} />);
{
  const t = repere("Le 26 mai 1942");
  plan("Carte offensive de Rommel", t, () => (
    <Carte
      vues={[{ t: 0, vue: VUE_CYRENAIQUE }]}
      calques={[
        { type: "lieu", nom: "Tobrouk", a: 0, cote: "h" },
        { type: "lieu", nom: "Gazala", a: 0, cote: "h" },
        { type: "ligne", points: [[23.15, 32.15], [23.3, 31.95], [23.38, 31.8], [23.48, 31.6]], a: 0, duree: 0.01, legende: "LIGNE DE GAZALA" },
        { type: "lieu", nom: "Bir Hakeim", a: 0, cote: "b", important: true },
        { type: "fleche", points: [[22.2, 31.9], [22.6, 31.35], [23.3, 31.15], [24.0, 31.35], [24.25, 31.75]], a: 0.8, duree: 2.4 },
      ]}
    />
  ));
  cartouche("26 MAI 1942", t + 0.3);
}
{
  const t = repere("Le 27 au matin");
  plan("Charge des chars italiens", t, (d) => <PlanClip src={`${C}/V2.mp4`} duree={d} />);
  cartouche("27 MAI 1942", t + 0.3);
}
{
  const t = repere("Quand le calme revient");
  const t2 = repere("prisonniers") - 0.5;
  plan("Chars détruits", t, (d) => <PlanImage src={`${S}/D8-chars-detruits.jpg`} duree={d} de={{ zoom: 1.05, x: 0.4 }} a={{ zoom: 1.2, x: 0.65, y: 0.6 }} />);
  compteur(30, "CHARS IMMOBILISÉS", t + 0.5, t2 - t - 0.5);
  compteur(91, "PRISONNIERS", t2, 2.6);
}
plan("Rommel s'est trompé", repere("Rommel comprend"), (d) => <SceneBuste duree={d} fond={`${S}/D8-chars-detruits.jpg`} {...ROMMEL} expression={(t) => (t < 0.6 ? "1" : "3")} largeur={700} cote="gauche" />);
plan("Encerclement", repere("de méthode") - 1.1, () => (
  <Carte
    vues={[{ t: 0, vue: VUE_CYRENAIQUE }, { t: 1.4, vue: VUE_FORT }]}
    calques={[
      { type: "lieu", nom: "Bir Hakeim", a: 0, cote: "b", important: true },
      { type: "anneau", centre: BH, rayon: 0.18, a: 1.4, duree: 1.6 },
      { type: "texte", texte: "FORCES DE L'AXE", position: [23.48, 31.36], a: 2.6, taille: 34, couleur: couleurs.rougeFrance },
    ]}
  />
));
plan("Ultimatum", repere("et somme les Français"), (d) => <PlanImage src={`${S}/D9-parlementaire.jpg`} duree={d} de={{ zoom: 1.05, x: 0.4 }} a={{ zoom: 1.15, x: 0.6 }} />);
plan("Réponse de Koenig", repere("Mais Koenig fait toujours"), (d) => <SceneKoenig duree={d} expression={(t) => (t < 0.8 ? "2" : "4")} />);
plan("Bombardements", repere("Commence alors un siège"), (d) => <SceneBombardement duree={d} />);
plan("Artillerie", repere("L'artillerie pilonne"), (d) => <PlanClip src={`${C}/V3.mp4`} duree={d} />);
plan("Tempête de sable", repere("La chaleur est écrasante"), (d) => <PlanImage src={`${S}/D11-tempete-sable.jpg`} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.18, x: 0.6, y: 0.6 }} />);
plan("La gourde", repere("et l'eau devient plus précieuse"), (d) => <PlanImage src={`${S}/D12-gourde.jpg`} duree={d} de={{ zoom: 1.0 }} a={{ zoom: 1.15, x: 0.48, y: 0.6 }} />);
plan("Dans leurs trous", repere("Dans leurs trous"), (d) => <PlanImage src={`${S}/D13-abri-nuit.jpg`} duree={d} de={{ zoom: 1.05, x: 0.3 }} a={{ zoom: 1.18, x: 0.6 }} />);
plan("Infirmerie", repere("Les blessés"), (d) => <PlanImage src={`${S}/D14-infirmerie.jpg`} duree={d} de={{ zoom: 1.12, y: 0.55 }} a={{ zoom: 1.25, x: 0.4, y: 0.55 }} />);
plan("Seuls", repere("Les renforts espérés"), () => (
  <Carte
    vues={[{ t: 0, vue: VUE_FORT }, { t: 2.5, vue: { centre: [24.5, 31.4], largeur: 9 } }]}
    calques={[
      { type: "lieu", nom: "Bir Hakeim", a: 0, cote: "b", important: true },
      { type: "anneau", centre: BH, rayon: 0.18, a: 0, duree: 0.01 },
      { type: "lieu", nom: "Tobrouk", a: 1.5, cote: "h" },
      { type: "lieu", nom: "Gazala", a: 1.5, cote: "h" },
      { type: "fleche", points: [[24.4, 31.9], [25.6, 31.55], [26.6, 31.4]], a: 1.8, duree: 1.4, couleur: couleurs.bleuFrance, epaisseur: 12 },
    ]}
  />
));

// =============================== LA PHRASE =================================
plan("Deux semaines", repere("Depuis deux semaines"), (d) => <SceneSoldats duree={d} />);
plan("De Gaulle envoie le message", repere("Alors depuis Londres"), (d) => <SceneBuste duree={d} fond={`${S}/D4-micro-bbc.jpg`} {...DEGAULLE} expression={() => "1"} largeur={560} cote="gauche" />);
plan("Koenig reçoit le message", repere("leur général"), (d) => <SceneKoenig duree={d} expression={() => "2"} />);
{
  const t = repere("Sachez");
  const citation = extrait("Sachez", "son orgueil");
  const relatif: Mot[] = citation.map((m, i, tous) => ({
    mot: (i === 0 ? "« " : "") + m.mot.replace(/[.,…]+$/, "") + (i === tous.length - 1 ? ". »" : ""),
    debut: m.debut - t + 0.4,
    fin: m.fin - t + 0.4,
  }));
  const regarde = citation.find((m) => /regarde/.test(m.mot))!;
  const orgueil = citation[citation.length - 1];
  plan("LA PHRASE", t - 0.4, (d) => (
    <ScenePhrase duree={d} citation={relatif} regarde={regarde.debut - t + 0.4} orgueil={orgueil.debut - t + 0.4} />
  ));
}
plan("Dix-huit mots", repere("mots envoyés par le chef") - 0.5, (d) => <SceneBuste duree={d} fond={`${S}/D4-micro-bbc.jpg`} {...DEGAULLE} expression={() => "1"} largeur={560} cote="droite" assombrir={0.65} />, 0.8);
plan("Ce qu'ils font compte", repere("Pour eux ces mots"), (d) => <SceneKoenig duree={d} expression={() => "4"} assombrir={0.6} />);

// =============================== LA SORTIE =================================
{
  const tOrdre = repere("Mais tenir ne suffit plus");
  plan("L'ordre de sortie", tOrdre, (d) => <PlanImage src={`${S}/D23-pc-britannique.jpg`} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.5, y: 0.45 }} />);
  const tPlan = repere("Le plan est simple");
  const t = tPlan - 0.3;
  const tCamions = repere("puis foncer");
  plan("Carte de la sortie", t, () => (
    <Carte
      vues={[{ t: 0, vue: VUE_FORT }]}
      calques={[
        { type: "lieu", nom: "Bir Hakeim", a: 0, cote: "h", important: true },
        { type: "anneau", centre: BH, rayon: 0.18, a: 0, duree: 0.01 },
        { type: "ligne", points: [[23.48, 31.6], [23.36, 31.52]], a: tPlan - t + 1.2, duree: 1.2, couleur: couleurs.parchemin, epaisseur: 26 },
        { type: "fleche", points: [[23.48, 31.6], [23.36, 31.52], [23.28, 31.44], [23.32, 31.35]], a: tCamions - t, duree: 2, couleur: couleurs.bleuFrance },
        { type: "texte", texte: "RENDEZ-VOUS", position: [23.32, 31.29], a: tCamions - t + 1.6, taille: 30 },
      ]}
    />
  ));
}
{
  const t = repere("Dans la nuit du 10 au 11 juin");
  plan("La colonne de nuit", t, (d) => <PlanClip src={`${C}/V4.mp4`} duree={d} />);
  cartouche("NUIT DU 10 AU 11 JUIN 1942", t + 0.3, 3.6);
}
plan("Le chaos", repere("Les mitrailleuses ouvrent le feu"), (d) => <SceneSecouee duree={d} src={`${S}/D17-chaos-nuit.jpg`} chocs={[0.4, 1.6, 2.9, 4.1]} />);
{
  const t = repere("Dans l'une des premières voitures");
  plan("La voiture de Koenig", t, (d) => <PlanClip src={`${C}/V5.mp4`} duree={d} />);
  const tT = repere("Une Anglaise") - 1.3;
  plan("Susan Travers", tT, (d) => <SceneBuste duree={d} fond={`${S}/D18-voiture-nuit.jpg`} {...TRAVERS} expression={() => "1"} largeur={640} cote="droite" assombrir={0.45} />);
  nom("SUSAN TRAVERS", "Volontaire des Forces françaises libres", tT + 0.3, 4.2, "gauche");
  plan("À travers les tirs", repere("À côté d'elle"), (d) => <SceneSecouee duree={d} src={`${S}/D18-voiture-nuit.jpg`} chocs={[1.2, 3.5]} />);
}
plan("Au matin", repere("Au matin"), (d) => <PlanImage src={`${S}/D19-voiture-aube.jpg`} duree={d} de={{ zoom: 1.0 }} a={{ zoom: 1.15, x: 0.55, y: 0.55 }} />);
plan("Elle est passée", repere("mais elle est passée"), (d) => <SceneBuste duree={d} fond={`${S}/D19-voiture-aube.jpg`} {...TRAVERS} expression={() => "2"} largeur={640} cote="gauche" assombrir={0.35} />);
{
  const t = repere("du jour environ") - 0.5;
  plan("Les survivants", t, (d) => <PlanImage src={`${S}/D20-aube-camions.jpg`} duree={d} de={{ zoom: 1.15, x: 0.3 }} a={{ zoom: 1.05 }} />);
  compteur(2500, "HOMMES RÉCHAPPÉS", repere("hommes ont rejoint") - 0.6, 3);
}
{
  const t = repere("Rommel lui-même écrira");
  plan("Rommel écrit", t, (d) => <SceneBuste duree={d} fond={`${S}/D8-chars-detruits.jpg`} {...ROMMEL} expression={() => "4"} largeur={700} cote="droite" />);
  const debutCitation = repere("Une fois de plus") - 0.3;
  const m = extrait("Une fois de plus", "apparemment désespérée").map((x) => ({ ...x, debut: x.debut - debutCitation, fin: x.fin - debutCitation }));
  plan("Citation de Rommel", debutCitation, (d) => (
    <SceneCitation duree={d} mots={m.map((x) => ({ ...x, mot: x.mot.replace(/[«»"]/g, "").trim() })).filter((x) => x.mot)} auteur="ERWIN ROMMEL, CARNETS" fond={`${S}/D8-chars-detruits.jpg`} />
  ));
}

// ========================= CE QUE ÇA A CHANGÉ ==============================
{
  const t = repere("Sur une carte");
  const tCher = repere("ont coûté cher") - 0.2;
  const tTemps = repere("les Britanniques ont gagné du temps");
  const tEgypte = repere("Rommel finira par");
  const tAlamein = repere("El Alamein");
  const tFin = repere("change aussi le regard") - 0.7;
  plan("Carte : Bir Hakeim", t, () => (
    <Carte
      vues={[{ t: 0, vue: VUE_CYRENAIQUE }]}
      calques={[
        { type: "lieu", nom: "Bir Hakeim", a: 0, cote: "b", important: true },
        { type: "lieu", nom: "Tobrouk", a: 0.3, cote: "h" },
      ]}
    />
  ));
  plan("Rommel furieux", tCher, (d) => <PlanImage src={`${S}/D24-rommel-furieux.jpg`} duree={d} de={{ zoom: 1.2, x: 0.35, y: 0.45 }} a={{ zoom: 1.05, x: 0.45, y: 0.5 }} />);
  const tT = tTemps - 0.3;
  plan("Carte : le temps gagné", tT, () => (
    <Carte
      vues={[{ t: 0, vue: VUE_CYRENAIQUE }, { t: tTemps - tT, vue: VUE_CYRENAIQUE }, { t: tTemps - tT + 2, vue: { centre: [26.5, 31.0], largeur: 12 } }]}
      calques={[
        { type: "lieu", nom: "Bir Hakeim", a: 0, cote: "b", important: true },
        { type: "lieu", nom: "Tobrouk", a: 0, cote: "h" },
        { type: "lieu", nom: "Marsa Matruh", a: tTemps - tT + 1.5, cote: "h" },
        { type: "lieu", nom: "El Alamein", a: tTemps - tT + 1.8, cote: "b" },
        { type: "lieu", nom: "Alexandrie", a: tTemps - tT + 1.8, cote: "h" },
        { type: "fleche", points: [[24.3, 31.9], [26.0, 31.45], [28.0, 31.0]], a: tTemps - tT + 0.3, duree: 2, couleur: couleurs.bleuFrance, epaisseur: 12 },
      ]}
    />
  ));
  plan("Carte : El Alamein", tEgypte, () => (
    <Carte
      vues={[{ t: 0, vue: { centre: [26.5, 31.0], largeur: 12 } }]}
      calques={[
        { type: "lieu", nom: "Tobrouk", a: 0, cote: "h" },
        { type: "lieu", nom: "Marsa Matruh", a: 0, cote: "h" },
        { type: "lieu", nom: "El Alamein", a: 0, cote: "b", important: true },
        { type: "lieu", nom: "Alexandrie", a: 0, cote: "h" },
        { type: "fleche", points: [[24.0, 31.7], [25.8, 31.2], [27.4, 31.0], [28.75, 30.7]], a: 0.2, duree: tAlamein - tEgypte - 0.2 },
        { type: "barre", centre: [28.95, 30.62], a: tAlamein - tEgypte + 0.2 },
      ]}
    />
  ));
  plan("Le regard des Alliés", tFin, (d) => <PlanImage src={`${S}/D5-colonne-brigade.jpg`} duree={d} de={{ zoom: 1.1, x: 0.4 }} a={{ zoom: 1.25, x: 0.62, y: 0.45 }} />);
  plan("Churchill et de Gaulle", repere("C'est le premier grand fait") - 0.2, (d) => <PlanImage src={`${S}/D25-poignee-de-main.jpg`} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.5, y: 0.45 }} />);
}
{
  const t = repere("Koenig lui continue la guerre");
  plan("Koenig après la guerre", t, (d) => <SceneKoenig duree={d} expression={() => "1"} />);
  nom("PIERRE KOENIG", "Maréchal de France (1984, à titre posthume)", repere("maréchal de France"), 4, "gauche");
}
{
  const t = repere("Et le 18 juin 1949");
  plan("Paris 1949", t, (d) => <PlanClip src={`${C}/V1.mp4`} duree={d} />);
  cartouche("PARIS — 18 JUIN 1949", t + 0.4);
}

// ================================ SORTIE ===================================
plan("La prochaine fois", repere("Alors la prochaine fois"), (d) => <PlanImage src={`${S}/D20-aube-camions.jpg`} duree={d} de={{ zoom: 1.3, x: 0.7, y: 0.4 }} a={{ zoom: 1.2, x: 0.6 }} assombrir={0.15} />);
plan("Le vieux fort", repere("Ce nom c'est celui"), (d) => <PlanClip src={`${D}/E-clip-fort.mp4`} duree={d} />);
plan("Seize jours", repere("hommes ont tenu") - 0.9, (d) => <PlanImage src={`${S}/D22-brigade-koenig.jpg`} duree={d} de={{ zoom: 1.4, x: 0.5, y: 0.4 }} a={{ zoom: 1.0 }} />);
compteur(10, "CONTRE 1", repere("contre") - 0.3, 2.4, couleurs.braise);
const FIN_VOIX = fin("abonnez-vous") + 0.6;
const tAbonnez = repere("Si vous voulez découvrir");
plan("Fin", tAbonnez, (d) => <EcranFin duree={d} />, 0.8);

// ---------------------------------------------------------------------------
// Conversion temps de la voix → temps de la vidéo.
// ---------------------------------------------------------------------------
const video = (t: number) => DEBUT + t + (t >= COUPURE ? GENERIQUE : 0);
export const DUREE_TOTALE = video(FIN_VOIX) + FIN_ECRAN;

// ---------------------------------------------------------------------------
// Musique (YouTube Audio Library). Niveaux mesurés (LUFS intégrés) de chaque morceau :
// on vise environ −28 LUFS sous la voix et −18 LUFS quand elle se tait.
// ---------------------------------------------------------------------------
const M = `${D}/musique`;
const niveaux = (lufs: number) => ({ sousVoix: gain(lufs, -31), seule: gain(lufs, -18) });
const pistes: Piste[] = (() => {
  const r = creerReperes(mots);
  const piege = video(r.repere("Début 1942")) - 1.5;
  const siege = video(r.repere("Commence alors un siège")) - 0.8;
  const deuxSemaines = video(r.repere("Depuis deux semaines"));
  const sortie = video(r.repere("Mais tenir ne suffit plus")) - 0.5;
  const citation = video(r.repere("Rommel lui-même écrira"));
  const consequences = video(r.repere("Sur une carte")) - 1;
  return [
    // Accroche, générique, Koenig : la caravane du désert, discrète puis plus présente.
    { nom: "Desert Caravan", src: `${M}/aaron-kenny-desert-caravan.wav`, debut: 0, fin: piege + 2, fonduEntree: 1.5, fonduSortie: 3.5, ...niveaux(-16.5) },
    // Le piège : la ligne de Gazala, la brigade, l'offensive, l'encerclement.
    { nom: "The New Order", src: `${M}/aaron-kenny-the-new-order.wav`, debut: piege, fin: siege + 2, fonduEntree: 3, fonduSortie: 3, ...niveaux(-11.1) },
    // Le siège, jusqu'à « Depuis deux semaines » : puis silence pour la phrase.
    { nom: "The Battle of 1066 (siège)", src: `${M}/patrick-patrikios-the-battle-of-1066.wav`, debut: siege, fin: deuxSemaines + 3, depuis: 25, fonduEntree: 2.5, fonduSortie: 4, ...niveaux(-15.7) },
    // La sortie de nuit : on reprend le même morceau, plus loin.
    { nom: "The Battle of 1066 (sortie)", src: `${M}/patrick-patrikios-the-battle-of-1066.wav`, debut: sortie, fin: citation + 3, depuis: 67, fonduEntree: 2, fonduSortie: 4, ...niveaux(-15.7) },
    // Ce que ça a changé, et la fin.
    { nom: "The Awakening", src: `${M}/patrick-patrikios-the-awakening.wav`, debut: consequences, fin: DUREE_TOTALE, fonduEntree: 3, fonduSortie: 4, ...niveaux(-11.2) },
  ];
})();
const parole = creerParole(mots.map((m) => ({ debut: video(m.debut), fin: video(m.fin) })));

export const BirHakeim: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);
  const plansVideo = plans.map((p, i) => {
    const debut = video(p.debut);
    const finPlan = i + 1 < plans.length ? video(plans[i + 1].debut) : DUREE_TOTALE;
    return { ...p, debutV: debut, finV: finPlan };
  });
  const finAccroche = video(COUPURE - 0.0001); // juste avant le générique
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      {plansVideo.map((p, i) => {
        // Le plan dure jusqu'au suivant (+ le fondu) ; au générique, il s'arrête net.
        const coupeAuGenerique = p.debutV < finAccroche && p.finV > finAccroche;
        const finReelle = coupeAuGenerique ? finAccroche + FONDU : p.finV + FONDU;
        const duree = finReelle - p.debutV;
        return (
          <Sequence key={i} name={p.nom} from={f(p.debutV)} durationInFrames={Math.max(1, f(duree))}>
            <Fondu actif={i > 0} duree={p.fondu ?? FONDU}>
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
      {incrustations.map((x, i) => (
        <Sequence key={`i${i}`} name={x.nom} from={f(video(x.debut))} durationInFrames={f(x.duree)}>
          {x.rendu(x.duree)}
        </Sequence>
      ))}

      <Vignettage />
      <Grain />

      <Musique pistes={pistes} parole={parole} />

      {/* Voix, en deux morceaux autour du générique. */}
      <Sequence name="Voix (accroche)" from={f(DEBUT)} durationInFrames={f(COUPURE)}>
        <Audio src={staticFile(`${D}/voix-v5.wav`)} />
      </Sequence>
      <Sequence name="Voix (suite)" from={f(DEBUT + COUPURE + GENERIQUE)}>
        <Audio src={staticFile(`${D}/voix-v5.wav`)} trimBefore={f(COUPURE)} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Fondu: React.FC<{ actif: boolean; duree: number; children: React.ReactNode }> = ({ actif, duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ opacity: actif ? interpolate(frame, [0, duree * fps], [0, 1], borne) : 1 }}>
      {children}
    </AbsoluteFill>
  );
};
