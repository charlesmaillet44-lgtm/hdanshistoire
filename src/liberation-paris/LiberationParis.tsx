import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Vignettage } from "../charte/Ambiance";
import { creerParole, gain, Musique, type Piste } from "../charte/Musique";
import { PlanClip, PlanImage } from "../charte/Plans";
import { creerReperes } from "../charte/reperes";
import { Cartouche, NomPersonnage } from "../charte/Textes";
import { borne, chargerPolices, couleurs } from "../charte/theme";
import { mots } from "./mots";
import { PlanBillets } from "./Billets";
import { BLEU, CarteAnimee, Citation, EcranFin, type ElementCarte, ENCRE, ListeNoms, PhotoAgence, PlanCompteur, PlanOrdre, Portrait, ROUGE, SousTitres } from "./composants";
import { Generique, SceneMessage } from "./scenes";

const BLUE_NUIT = "#23396B";
// Capot de la jeep D26 (haut-gauche, haut-droite, bas-gauche), en pixels de la vidéo.
/** Passe à true quand l'image D38 (traque des maquis) est dans public/. */
const D38_PRETE = true;
// Espagne sur la carte C4 bis, sous la frontière.
const ESPAGNE: [number, number][] = [[40, 262], [250, 282], [262, 192], [450, 252], [580, 282], [600, 422], [820, 422], [900, 470], [1000, 432], [1100, 482], [1250, 412], [1390, 430], [1400, 500], [1440, 560], [1380, 700], [1250, 860], [1000, 920], [940, 1060], [40, 1060]];

chargerPolices();

const D = "liberation-paris";
const S = `${D}/scenes`;
const C = `${D}/clips`;
const P = `${D}/personnages`;
const K = `${D}/cartes`;
const VOIX = `${D}/voix/voix.wav`;

// ---------------------------------------------------------------------------
// Temps de la vidéo : la voix commence après DEBUT secondes, et un générique de
// GENERIQUE secondes est inséré après l'accroche (la voix est coupée en deux).
// ---------------------------------------------------------------------------
const DEBUT = 0.6;
const GENERIQUE = 4.5;
const FONDU = 0.35;

const { repere, fin } = creerReperes(mots);

type Plan = { debut: number; rendu: (duree: number) => React.ReactNode; nom: string; fondu?: number };
type Incrustation = { debut: number; duree: number; rendu: (duree: number) => React.ReactNode; nom: string };

const plans: Plan[] = [];
const incrustations: Incrustation[] = [];
const plan = (nom: string, debut: number, rendu: Plan["rendu"], fondu?: number) => plans.push({ nom, debut, rendu, fondu });
const incruster = (nom: string, debut: number, duree: number, rendu: Incrustation["rendu"]) =>
  incrustations.push({ nom, debut, duree, rendu });
const cartouche = (texte: string, debut: number, duree = 3.4) =>
  incruster(`Cartouche ${texte}`, debut, duree, (d) => <Cartouche texte={texte} duree={d} />);
const nom = (n: string, role: string, debut: number, duree = 4, cote: "gauche" | "droite" = "gauche") =>
  incruster(`Nom ${n}`, debut, duree, (d) => (
    <Disparition duree={d}>
      <NomPersonnage nom={n} role={role} cote={cote} />
    </Disparition>
  ));

/** Fait disparaître une incrustation en fondu à la fin de sa durée. */
const Disparition: React.FC<{ duree: number; children: React.ReactNode }> = ({ duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [(duree - 0.5) * fps, duree * fps], [1, 0], borne) }}>{children}</AbsoluteFill>;
};

// ============================== ACCROCHE ===================================
plan("Le petit avion (clip)", repere("Le 24 août 1944"), (d) => <PlanClip src={`${C}/V1-piper.mp4`} duree={d} />);
cartouche("PARIS — 24 AOÛT 1944, 17 H", repere("vers 5h") - 0.3, 4);
plan("Le Piper au-dessus des toits", repere("C'est un Piper"), (d) => (
  <PlanImage src={`${S}/D1-piper-paris.jpg`} duree={d} de={{ zoom: 1.08, x: 0.45 }} a={{ zoom: 1.22, x: 0.5, y: 0.4 }} />
));
{
  const t = repere("Aux commandes");
  plan("Callet et Mantoux dans l'avion", t, (d) => (
    <PlanImage src={`${S}/D2-message-lache.jpg`} duree={d} de={{ zoom: 1.04, x: 0.45 }} a={{ zoom: 1.28, x: 0.66, y: 0.5 }} />
  ));
  nom("CAPITAINE CALLET", "Pilote", repere("capitaine") - 0.1, 2.3, "gauche");
  nom("LIEUTENANT MANTOUX", "Observateur", repere("lieutenant") - 0.1, 3.2, "gauche");
}
plan("Le sac tombe dans la cour (clip)", repere("qui tombe") - 0.2, (d) => <PlanClip src={`${C}/V2bis-message.mp4`} duree={d} />);
cartouche("PRÉFECTURE DE POLICE", repere("Dans la cour"), 3.6);
{
  const t = repere("déplient le papier") - 0.2;
  const rel = (mot: string) => repere(mot) - t;
  const leclerc = rel("Leclerc");
  const tenez = rel("Tenez");
  const bon = rel("bon");
  const nous = rel("nous arrivons");
  const arrivons = rel("arrivons");
  plan("Le message de Leclerc", t, (d) => (
    <SceneMessage
      duree={d}
      mots={[
        { texte: "Tenez", debut: tenez, ligne: 0 },
        { texte: "bon.", debut: bon, ligne: 0 },
        { texte: "Nous", debut: nous, ligne: 1 },
        { texte: "arrivons.", debut: arrivons, ligne: 1 },
        { texte: "Leclerc", debut: Math.max(leclerc, arrivons + 0.6), ligne: 2 },
      ]}
    />
  ));
}
plan("Les plans américains", repere("Ce que ces hommes ignorent"), (d) => (
  <PlanImage src={`${S}/D14-confrontation-qg.jpg`} duree={d} de={{ zoom: 1.06, x: 0.45 }} a={{ zoom: 1.3, x: 0.3, y: 0.45 }} />
));
plan("Forcer la main des alliés", repere("et que pour tenir"), (d) => (
  <PlanImage src={`${S}/D16-2edb-en-route.jpg`} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.16, x: 0.42, y: 0.55 }} />
));
const COUPURE = fin("propres alliés") + 0.35; // fin de l'accroche : générique

// ============================== LE VRAI ENJEU ==============================
const fondFlou = (n: string) => `${S}/${n}.jpg`;
plan("Roosevelt", repere("En 1944"), (d) => (
  <Portrait duree={d} src={`${P}/P9-roosevelt.jpg`} zone={[0.092, 0.08, 0.452, 0.93]} fond={fondFlou("D14-confrontation-qg")} cote="droite" nom="FRANKLIN D. ROOSEVELT" role="Président des États-Unis" nomA={0.6} />
));
cartouche("WASHINGTON, 1944", repere("à Washington") - 0.2, 3.2);
plan("Les billets alliés", repere("Les alliés ont même préparé"), (d) => <PlanBillets duree={d} />);
plan("Churchill", repere("L'Angleterre"), (d) => (
  <Portrait duree={d} src={`${P}/P10-churchill.jpg`} zone={[0.058, 0.05, 0.478, 0.95]} fond={fondFlou("D6-wagon-dispute")} cote="droite" nom="WINSTON CHURCHILL" role="Premier ministre britannique" nomA={0.5} />
));
const tR0 = repere("Le 4 juin 1944");
plan("La dispute dans le wagon", tR0, (d) => (
  <PlanImage src={`${S}/D6-wagon-dispute.jpg`} duree={d} de={{ zoom: 1.06, x: 0.5 }} a={{ zoom: 1.22, x: 0.62, y: 0.42 }} />
));
cartouche("4 JUIN 1944", tR0 + 0.2, 3.4);
{
  const t = repere("Selon De Gaulle");
  const r = (p: string) => repere(p) - t;
  const m = [
    { texte: "Chaque fois qu'il nous faudra choisir entre l'Europe et le grand large,", debut: r("Chaque fois qu il nous") },
    { texte: "nous serons toujours pour le grand large.", debut: r("nous serons toujours") },
    { texte: "Chaque fois qu'il me faudra choisir entre vous et Roosevelt,", debut: r("Chaque fois qu il me") },
    { texte: "je choisirai toujours Roosevelt.", debut: r("je choisirai") },
  ];
  plan("Citation de Churchill", t, (d) => <Citation duree={d} fond={fondFlou("D6-wagon-dispute")} morceaux={m} auteur="WINSTON CHURCHILL À DE GAULLE, 4 JUIN 1944" taille={58} />);
}
plan("De Gaulle seul", repere("La France est donc seule"), (d) => (
  <Portrait duree={d} src={`${P}/P6-degaulle-expressions.jpg`} zone={[0.038, 0.05, 0.328, 0.94]} fond={fondFlou("D32-discours")} nom="CHARLES DE GAULLE" role="Chef de la France libre" nomA={0.5} />
));
plan("Paris, l'enjeu", repere("Celui qui libérera Paris"), (d) => (
  <PlanImage src={`${S}/D1-piper-paris.jpg`} duree={d} de={{ zoom: 1.35, x: 0.58, y: 0.42 }} a={{ zoom: 1.12, x: 0.5, y: 0.5 }} />
));
plan("Si ce sont les Américains", repere("Si ce sont les Américains"), (d) => (
  <PlanImage src={`${S}/D33-americains-arc.jpg`} duree={d} de={{ zoom: 1.08 }} a={{ zoom: 1.2, x: 0.5, y: 0.4 }} filtre="saturate(0.6)" />
));
plan("Si ce sont les Français", repere("Si ce sont les Français"), (d) => (
  <PlanImage src={`${S}/D30-foule.jpg`} duree={d} de={{ zoom: 1.06 }} a={{ zoom: 1.2, x: 0.55, y: 0.45 }} />
));

// ============================== PARIS SE SOULÈVE ===========================
{
  const t = repere("Début août 1944");
  const r = (p: string) => repere(p) - t;
  const perce = r("ont enfin percé");
  const bretagne = r("vers la Bretagne");
  const loire = r("vers la Loire");
  const provence = r("Le 15 août");
  const reste = r("tout le reste du pays");
  const elements: ElementCarte[] = [
    { type: "point", x: 950, y: 338, debut: 0.4 },
    { type: "nom", x: 950, y: 300, texte: "PARIS", debut: 0.5 },
    { type: "zone", points: [[600, 240], [700, 290], [845, 280], [820, 360], [780, 440], [710, 490], [600, 505], [520, 470], [400, 440], [345, 385], [420, 345], [520, 360], [590, 300]], couleur: BLEU, debut: perce - 0.2, opacite: 0.4 },
    { type: "nom", x: 560, y: 432, texte: "Zone libérée", debut: perce + 0.3, italique: true, couleur: BLEU, taille: 44 },
    { type: "fleche", points: [[660, 330], [570, 370], [430, 385]], couleur: BLEU, debut: bretagne - 0.3, duree: 1.2 },
    { type: "fleche", points: [[680, 345], [730, 410], [770, 475]], couleur: BLEU, debut: loire - 0.3, duree: 1.2 },
    { type: "fleche", points: [[1400, 1020], [1360, 950], [1320, 895]], couleur: BLEU, debut: provence, duree: 1.2 },
    { type: "nom", x: 1480, y: 985, texte: "15 AOÛT", debut: provence + 0.6, couleur: BLEU, taille: 40 },
    { type: "zone", points: [[845, 280], [900, 110], [1010, 130], [1130, 200], [1280, 250], [1460, 250], [1500, 330], [1430, 460], [1300, 570], [1360, 700], [1440, 830], [1300, 900], [1220, 915], [1100, 900], [1010, 960], [880, 980], [700, 920], [640, 880], [640, 700], [620, 600], [600, 505], [710, 490], [780, 440], [820, 360]], couleur: ROUGE, debut: reste - 0.2, opacite: 0.45, hachures: true },
    { type: "nom", x: 1130, y: 640, texte: "OCCUPÉ", debut: reste + 0.4, couleur: ROUGE, taille: 70 },
  ];
  plan("Carte : la France coupée en deux", t, (d) => (
    <CarteAnimee src={`${K}/C1bis-carte-france.jpg`} duree={d} de={{ zoom: 1.0 }} a={{ zoom: 1.05, x: 0.5, y: 0.52 }} elements={elements} />
  ));
  cartouche("DÉBUT AOÛT 1944", t + 0.2, 3.2);
}
plan("La traque des maquis", repere("Et plus la défaite approche"), (d) => (
  D38_PRETE
    ? <PlanImage src={`${S}/D38-traque-maquis.jpg`} duree={d} de={{ zoom: 1.04, x: 0.5 }} a={{ zoom: 1.16, x: 0.45, y: 0.5 }} />
    : <PlanImage src={`${S}/D7-wagons.jpg`} duree={d} de={{ zoom: 1.04, x: 0.4 }} a={{ zoom: 1.12, x: 0.35, y: 0.52 }} filtre="saturate(0.8)" />
));
plan("Les wagons de déportés", repere("Les derniers convois"), (d) => (
  <PlanImage src={`${S}/D7-wagons.jpg`} duree={d} de={{ zoom: 1.12, x: 0.35, y: 0.52 }} a={{ zoom: 1.22, x: 0.3, y: 0.55 }} filtre="saturate(0.8)" />
));
{
  const t = repere("Le 16 août");
  const exec = repere("sont exécutés") - t;
  plan("La cascade du bois de Boulogne", t, (d) => (
    <AbsoluteFill>
      <PlanImage src={`${S}/D8-cascade.jpg`} duree={d} de={{ zoom: 1.05, x: 0.45 }} a={{ zoom: 1.16, x: 0.48, y: 0.5 }} />
      <Sequence from={Math.round(exec * 24)}>
        <Fondu actif duree={1.4}>
          <PlanImage src={`${S}/D8bis-cascade-prisonniers.jpg`} duree={d - exec} de={{ zoom: 1.1, x: 0.5, y: 0.5 }} a={{ zoom: 1.2, x: 0.6, y: 0.55 }} />
        </Fondu>
      </Sequence>
    </AbsoluteFill>
  ));
  cartouche("BOIS DE BOULOGNE, 16 AOÛT 1944", t + 0.2, 3.6);
}
plan("La grève des cheminots", repere("Mais Paris ne veut plus attendre"), (d) => (
  <PlanImage src={`${S}/D9-greve-cheminots.jpg`} duree={d} de={{ zoom: 1.04 }} a={{ zoom: 1.18, x: 0.4, y: 0.6 }} />
));
cartouche("10 AOÛT : GRÈVE DES CHEMINOTS", repere("Le 10 août") + 0.2, 3);
plan("Policiers et résistants", repere("Le 15 c'est au tour"), (d) => (
  <PlanImage src={`${P}/P12-insurges.jpg`} duree={d} de={{ zoom: 1.02, x: 0.5 }} a={{ zoom: 1.2, x: 0.62, y: 0.4 }} />
));
cartouche("18 AOÛT : ORDRE D'INSURRECTION", repere("Le 18") + 0.3, 4.4);
const tR1 = repere("Le 19 août au matin");
plan("La prise de la préfecture", tR1, (d) => (
  <PlanImage src={`${S}/D10-prise-prefecture.jpg`} duree={d} de={{ zoom: 1.04 }} a={{ zoom: 1.18, x: 0.45, y: 0.35 }} />
));
cartouche("19 AOÛT 1944, PRÉFECTURE DE POLICE", tR1 + 0.3, 3.6);
plan("Les résistants attaquent", repere("Dans les jours qui suivent"), (d) => (
  <PlanImage src={`${S}/D11-barricade.jpg`} duree={d} de={{ zoom: 1.04, x: 0.4 }} a={{ zoom: 1.18, x: 0.55, y: 0.6 }} />
));
plan("Les barricades (clip)", repere("On dépave les rues"), (d) => <PlanClip src={`${C}/V3bis-barricade.mp4`} duree={d} />);
plan("Face aux chars", repere("Mais les insurgés ont peu"), (d) => (
  <PlanImage src={`${S}/D12-char-barricade.jpg`} duree={d} de={{ zoom: 1.05, x: 0.45 }} a={{ zoom: 1.22, x: 0.55, y: 0.35 }} />
));
{
  const t = repere("et Hitler a donné un ordre");
  const debut = repere("Paris ne doit pas") - t;
  const finOrdre = fin("champ de ruines") - t;
  plan("L'ordre d'Hitler", t, (d) => (
    <PlanOrdre
      duree={d}
      debut={debut}
      fin={finOrdre}
      source="ORDRE D'HITLER — 23 AOÛT 1944"
      texte="PARIS NE DOIT PAS TOMBER ENTRE LES MAINS DE L'ENNEMI, OU ALORS SEULEMENT COMME UN CHAMP DE RUINES."
    />
  ));
}

// ============================== 21 AOÛT ====================================
plan("Eisenhower", repere("Mais pour les alliés, Paris n'est pas"), (d) => (
  <Portrait duree={d} src={`${P}/P8-eisenhower-expressions.jpg`} zone={[0.068, 0.05, 0.488, 0.96]} fond={fondFlou("D14-confrontation-qg")} nom="GÉNÉRAL EISENHOWER" role="Commandant en chef allié" nomA={0.5} />
));
{
  const t = repere("Pas de combat de rue");
  const rhin = repere("foncer vers le Rhin") - t;
  const elements: ElementCarte[] = [
    { type: "point", x: 1725, y: 565, debut: 0.2, rayon: 16 },
    { type: "nom", x: 1725, y: 510, texte: "PARIS", debut: 0.3, taille: 52 },
    { type: "fleche", points: [[1000, 470], [1250, 420], [1500, 360], [1700, 300], [1880, 250]], couleur: ENCRE, debut: 0.8, duree: 2.2, epaisseur: 16 },
    { type: "fleche", points: [[1000, 730], [1300, 800], [1550, 850], [1720, 860], [1880, 820]], couleur: ENCRE, debut: 1.2, duree: 2.2, epaisseur: 16 },
    { type: "nom", x: 1250, y: 380, texte: "ARMÉES ALLIÉES", debut: 1.6, italique: true, taille: 40 },
    { type: "nom", x: 1860, y: 960, texte: "VERS LE RHIN", debut: rhin, ancre: "end", couleur: ROUGE, taille: 46 },
  ];
  plan("Carte : contourner Paris", t, (d) => (
    <CarteAnimee src={`${K}/C2bis-carte-normandie-paris.jpg`} duree={d} de={{ zoom: 1.05, x: 0.6 }} a={{ zoom: 1.12, x: 0.7, y: 0.5 }} elements={elements} />
  ));
}
const tR2 = repere("Le 21 août");
plan("La confrontation au QG", tR2, (d) => (
  <PlanImage src={`${S}/D14-confrontation-qg.jpg`} duree={d} de={{ zoom: 1.04, x: 0.5 }} a={{ zoom: 1.18, x: 0.6, y: 0.45 }} />
));
cartouche("21 AOÛT 1944", tR2 + 0.2, 3);
plan("Le ton monte", repere("Entre les deux hommes"), (d) => (
  <PlanImage src={`${S}/D14-confrontation-qg.jpg`} duree={d} de={{ zoom: 1.35, x: 0.35, y: 0.45 }} a={{ zoom: 1.45, x: 0.3, y: 0.42 }} />
));
plan("Leclerc", repere("Les soldats de De Gaulle"), (d) => (
  <Portrait duree={d} src={`${P}/P4bis-leclerc-expressions.jpg`} zone={[0.04, 0.1, 0.33, 0.92]} fond={fondFlou("D16-2edb-en-route")} cote="droite" nom="GÉNÉRAL LECLERC" role="2e division blindée" nomA={0.6} />
));
plan("La 2e DB, chars américains", repere("Une division française"), (d) => (
  <PlanImage src={`${S}/D16-2edb-en-route.jpg`} duree={d} de={{ zoom: 1.1, x: 0.35, y: 0.6 }} a={{ zoom: 1.2, x: 0.5, y: 0.55 }} />
));
plan("Leclerc désobéit", repere("Leclerc ne doit pas bouger"), (d) => (
  <Portrait duree={d} src={`${P}/P4bis-leclerc-expressions.jpg`} zone={[0.355, 0.1, 0.645, 0.92]} fond={fondFlou("D15-guillebon")} cote="gauche" />
));
plan("Le détachement Guillebon", repere("Le jour même"), (d) => (
  <PlanImage src={`${S}/D15-guillebon.jpg`} duree={d} de={{ zoom: 1.04, x: 0.4 }} a={{ zoom: 1.18, x: 0.3, y: 0.6 }} />
));
nom("COMMANDANT DE GUILLEBON", "2e division blindée", repere("commandant de Guilbon") - 0.1, 3.2, "droite");
{
  const t = repere("Il poute jusqu'à Trappes");
  const elements: ElementCarte[] = [
    { type: "point", x: 1725, y: 565, debut: 0, rayon: 16 },
    { type: "nom", x: 1725, y: 510, texte: "PARIS", debut: 0, taille: 52 },
    { type: "point", x: 960, y: 640, debut: 0, couleur: BLEU },
    { type: "nom", x: 960, y: 700, texte: "ARGENTAN", debut: 0.1, taille: 36 },
    { type: "fleche", points: [[975, 635], [1200, 655], [1420, 640], [1605, 622]], couleur: BLEU, debut: 0.3, duree: 2 },
    { type: "point", x: 1630, y: 620, debut: 2.2, couleur: BLEU },
    { type: "nom", x: 1610, y: 690, texte: "TRAPPES", debut: 2.3, taille: 40, couleur: BLEU },
    { type: "nom", x: 1290, y: 610, texte: "Détachement Guillebon", debut: 1.2, italique: true, couleur: BLEU, taille: 40 },
  ];
  plan("Carte : jusqu'à Trappes", t, (d) => (
    <CarteAnimee src={`${K}/C2bis-carte-normandie-paris.jpg`} duree={d} de={{ zoom: 1.1, x: 0.65, y: 0.55 }} a={{ zoom: 1.2, x: 0.75, y: 0.57 }} elements={elements} />
  ));
}

// ============================== 22 AOÛT ====================================
plan("Eisenhower devant le fait accompli", repere("Les américains sont devant"), (d) => (
  <Portrait duree={d} src={`${P}/P8-eisenhower-expressions.jpg`} zone={[0.5, 0.05, 0.92, 0.96]} fond={fondFlou("D14-confrontation-qg")} cote="droite" />
));
plan("Paris insurgé", repere("Paris est insurgé"), (d) => (
  <PlanImage src={`${S}/D36-combats-rue.jpg`} duree={d} de={{ zoom: 1.04, x: 0.4, y: 0.6 }} a={{ zoom: 1.16, x: 0.55, y: 0.5 }} />
));
plan("Le soulèvement menacé", repere("Si les Allemands écrasent"), (d) => (
  <PlanImage src={`${S}/D12-char-barricade.jpg`} duree={d} de={{ zoom: 1.3, x: 0.5, y: 0.3 }} a={{ zoom: 1.4, x: 0.5, y: 0.28 }} assombrir={0.15} />
));
const tR3 = repere("Le 22 août");
plan("La 2e DB s'ébranle", tR3, (d) => (
  <PlanImage src={`${S}/D16-2edb-en-route.jpg`} duree={d} de={{ zoom: 1.06 }} a={{ zoom: 1.18, x: 0.4, y: 0.5 }} />
));
cartouche("22 AOÛT 1944", tR3 + 0.2, 3);
plan("Une division américaine", repere("Mais les Américains ne laisseront"), (d) => (
  <PlanImage src={`${S}/D17-course-americains.jpg`} duree={d} de={{ zoom: 1.05, x: 0.6 }} a={{ zoom: 1.2, x: 0.7, y: 0.6 }} />
));
{
  const t = repere("Une division américaine marchera");
  const elements: ElementCarte[] = [
    { type: "point", x: 1725, y: 565, debut: 0, rayon: 16 },
    { type: "nom", x: 1725, y: 510, texte: "PARIS", debut: 0, taille: 52 },
    { type: "fleche", points: [[960, 640], [1250, 690], [1500, 670], [1690, 590]], couleur: BLEU, debut: 0.3, duree: 3 },
    { type: "nom", x: 1240, y: 650, texte: "2e DB", debut: 0.8, couleur: BLEU, taille: 46 },
    { type: "fleche", points: [[1000, 860], [1300, 900], [1560, 820], [1710, 615]], couleur: ENCRE, debut: 0.6, duree: 3 },
    { type: "nom", x: 1300, y: 960, texte: "4e DIVISION US", debut: 1.1, taille: 40 },
  ];
  plan("Carte : la course", t, (d) => (
    <CarteAnimee src={`${K}/C2bis-carte-normandie-paris.jpg`} duree={d} de={{ zoom: 1.08, x: 0.62, y: 0.62 }} a={{ zoom: 1.16, x: 0.7, y: 0.6 }} elements={elements} />
  ));
}

// ============================== 24 AOÛT ====================================
{
  const t = repere("Le 24 août, la deuxième");
  const elements: ElementCarte[] = [
    { type: "point", x: 1060, y: 555, debut: 0.3 },
    { type: "point", x: 1010, y: 600, debut: 0.3, couleur: BLEU },
    { type: "nom", x: 960, y: 650, texte: "PRÉFECTURE", debut: 0.5, taille: 34, ancre: "end" },
    { type: "fleche", points: [[620, 1090], [700, 1010], [760, 960]], couleur: BLEU, debut: 0.6, duree: 1.4, epaisseur: 18 },
    { type: "fleche", points: [[1000, 1095], [1040, 1030], [1080, 985]], couleur: BLEU, debut: 0.9, duree: 1.4, epaisseur: 18 },
    { type: "nom", x: 860, y: 1040, texte: "2e DB", debut: 1.4, couleur: BLEU, taille: 48 },
  ];
  plan("Carte : l'attaque par le sud", t, (d) => (
    <CarteAnimee src={`${K}/C3bis-carte-paris.jpg`} duree={d} de={{ zoom: 1.05, y: 0.6 }} a={{ zoom: 1.12, y: 0.62 }} elements={elements} />
  ));
  cartouche("24 AOÛT 1944", t + 0.2, 3);
}
const tAntony = repere("Mais à Antony");
plan("La Croix-de-Berny", tAntony, (d) => (
  <PlanImage src={`${S}/D18-croix-de-berny.jpg`} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.2, x: 0.35, y: 0.6 }} />
));
const tBerny = tAntony + 0.2;
const tR4 = repere("devant la prison");
cartouche("LA CROIX-DE-BERNY", tBerny, Math.min(2.6, tR4 + 0.3 - tBerny - 0.3));
plan("La prison de Fresnes", tR4, (d) => (
  <PlanImage src={`${S}/D19-fresnes.jpg`} duree={d} de={{ zoom: 1.05, x: 0.4 }} a={{ zoom: 1.18, x: 0.6, y: 0.5 }} />
));
cartouche("PRISON DE FRESNES", tR4 + 0.3, 3.2);
plan("Le Piper, le même jour", repere("C'est ce jour-là"), (d) => (
  <PlanImage src={`${S}/D2-message-lache.jpg`} duree={d} de={{ zoom: 1.2, x: 0.6 }} a={{ zoom: 1.05, x: 0.5 }} />
));
{
  const t = repere("leur message") + 0.2;
  const r = (p: string) => repere(p) - t;
  const tenez = r("Tenez");
  const bon = r("bon");
  const arrivons = r("arrivons");
  plan("Le message (rappel)", t, (d) => (
    <SceneMessage
      duree={d}
      mots={[
        { texte: "Tenez", debut: tenez, ligne: 0 },
        { texte: "bon.", debut: bon, ligne: 0 },
        { texte: "Nous", debut: arrivons - 0.25, ligne: 1 },
        { texte: "arrivons.", debut: arrivons, ligne: 1 },
        { texte: "Leclerc", debut: arrivons + 0.5, ligne: 2 },
      ]}
    />
  ));
}
plan("Le soir tombe", repere("Le soir tombe"), (d) => (
  <PlanImage src={`${S}/D20-leclerc-dronne.jpg`} duree={d} de={{ zoom: 1.1, x: 0.25, y: 0.5 }} a={{ zoom: 1.2, x: 0.2, y: 0.55 }} />
));
plan("Les Américains premiers ?", repere("Si les Français ne passent pas"), (d) => (
  <PlanImage src={`${S}/D17-course-americains.jpg`} duree={d} de={{ zoom: 1.15, x: 0.45, y: 0.4 }} a={{ zoom: 1.28, x: 0.4, y: 0.35 }} filtre="brightness(0.75) saturate(0.7)" />
));
plan("Leclerc appelle Dronne", repere("Vers 20h"), (d) => (
  <PlanImage src={`${S}/D20-leclerc-dronne.jpg`} duree={d} de={{ zoom: 1.06, x: 0.6 }} a={{ zoom: 1.25, x: 0.72, y: 0.4 }} />
));
const tNomDronne = repere("le capitaine Raymond") - 0.1;
const tOrdreLeclerc = repere("Il lui donne un ordre");
nom("CAPITAINE RAYMOND DRONNE", "Régiment de marche du Tchad", tNomDronne, Math.min(4, tOrdreLeclerc - tNomDronne - 0.3), "gauche");
{
  const t = tOrdreLeclerc;
  const r = (p: string) => repere(p) - t;
  const m = [
    { texte: "Prendre quelques véhicules.", debut: r("Prendre quelques") },
    { texte: "Éviter les points de résistance par les petites routes.", debut: r("éviter les points") },
    { texte: "Entrer dans Paris le soir même.", debut: r("et entrer") },
  ];
  plan("L'ordre de Leclerc", t, (d) => <Citation duree={d} fond={fondFlou("D20-leclerc-dronne")} morceaux={m} auteur="LECLERC À DRONNE, 24 AOÛT, 20 H" guillemets={false} />);
}

// ============================== LA NUEVE ===================================
plan("Dronne", repere("Drone commande"), (d) => (
  <Portrait duree={d} src={`${P}/P2-dronne-expressions.jpg`} zone={[0.196, 0.03, 0.486, 0.48]} fond={fondFlou("D25-dronne-espagnols")} nom="RAYMOND DRONNE" role="9e compagnie" nomA={0.5} />
));
plan("La Nueve", repere("Tout le monde l'appelle"), (d) => (
  <PlanImage src={`${S}/D25-dronne-espagnols.jpg`} duree={d} de={{ zoom: 1.04 }} a={{ zoom: 1.16, x: 0.5, y: 0.45 }} />
));
cartouche("« LA NUEVE » : LA NEUVIÈME", repere("la Noébé") - 0.2, 3.6);
{
  const t = repere("Car sur ces quelques");
  const a_s = repere("146") - t - 0.2;
  plan("146 Espagnols", t, (d) => (
    <PlanCompteur duree={d} src={`${P}/P11-nueve-visages.jpg`} de={{ zoom: 1.02 }} a={{ zoom: 1.1 }} valeur={146} legende="ESPAGNOLS SUR 160 HOMMES" a_s={a_s} />
  ));
}
plan("Les vaincus de la guerre civile", repere("Ce sont des républicains"), (d) => (
  <PlanImage src={`${S}/D22-retirada.jpg`} duree={d} de={{ zoom: 1.2, x: 0.45, y: 0.55 }} a={{ zoom: 1.3, x: 0.4, y: 0.6 }} filtre="saturate(0.8)" />
));
{
  const t = repere("En 1936, quand Franco");
  const elements: ElementCarte[] = [
    { type: "nom", x: 640, y: 130, texte: "FRANCE", debut: 0.3, taille: 64 },
    { type: "nom", x: 640, y: 720, texte: "ESPAGNE", debut: 0.6, taille: 74 },
    { type: "nom", x: 920, y: 985, texte: "BARCELONE", debut: 1, taille: 38 },
    { type: "point", x: 920, y: 1035, debut: 1 },
    { type: "nom", x: 640, y: 810, texte: "Guerre civile, 1936 – 1939", debut: 1.6, italique: true, couleur: ROUGE, taille: 46 },
  ];
  plan("Carte : l'Espagne en 1936", t, (d) => (
    <CarteAnimee src={`${K}/C4bis-carte-retirada.jpg`} duree={d} de={{ zoom: 1.04, x: 0.42 }} a={{ zoom: 1.1, x: 0.45, y: 0.55 }} elements={elements} />
  ));
}
plan("Les volontaires français", repere("Mais environ 10 000"), (d) => (
  <PlanImage src={`${S}/D21-volontaires-1936.jpg`} duree={d} de={{ zoom: 1.04, x: 0.4 }} a={{ zoom: 1.18, x: 0.35, y: 0.5 }} />
));
cartouche("LES BRIGADES INTERNATIONALES", repere("dans les brigades") - 0.5, 3.4);
{
  const t = repere("En 1939");
  const elements: ElementCarte[] = [
    { type: "nom", x: 640, y: 130, texte: "FRANCE", debut: 0, taille: 64 },
    { type: "nom", x: 360, y: 640, texte: "ESPAGNE", debut: 0, taille: 74 },
    { type: "fleche", points: [[930, 1000], [1120, 820], [1270, 600], [1260, 440], [1290, 320]], couleur: ROUGE, debut: 0.3, duree: 2.6, epaisseur: 18 },
    { type: "fleche", points: [[620, 720], [760, 560], [830, 430], [980, 330], [1200, 270]], couleur: ROUGE, debut: 0.7, duree: 2.6, epaisseur: 14 },
    { type: "point", x: 1270, y: 282, debut: 2.6 },
    { type: "nom", x: 1240, y: 240, texte: "PERPIGNAN", debut: 2.7, taille: 36, ancre: "end" },
    { type: "nom", x: 1100, y: 1000, texte: "500 000 réfugiés", debut: 1.2, italique: true, couleur: ROUGE, taille: 50, ancre: "start" },
    { type: "nom", x: 330, y: 960, texte: "FÉVRIER 1939", debut: 0.5, taille: 44 },
  ];
  plan("Carte : la Retirada", t, (d) => (
    <CarteAnimee src={`${K}/C4bis-carte-retirada.jpg`} duree={d} de={{ zoom: 1.04 }} a={{ zoom: 1.1, x: 0.55, y: 0.45 }} elements={elements} />
  ));
}
const tR5 = repere("Mais en guise d'accueil");
plan("Les camps sur la plage", tR5, (d) => (
  <PlanImage src={`${S}/D23-camp-plage.jpg`} duree={d} de={{ zoom: 1.1 }} a={{ zoom: 1.22, x: 0.45, y: 0.55 }} />
));
cartouche("ARGELÈS-SUR-MER, FÉVRIER 1939", tR5 + 0.5, 4);
plan("Ils s'engagent pour la France", repere("Et pourtant"), (d) => (
  <PlanImage src={`${S}/D37-engagement-espagnols.jpg`} duree={d} de={{ zoom: 1.04, x: 0.4, y: 0.5 }} a={{ zoom: 1.14, x: 0.35, y: 0.5 }} />
));
{
  const t = repere("Sur leur half");
  const r = (p: string) => repere(p) - t;
  const noms = [
    { texte: "GUADALAJARA", debut: r("Guadalajaja") },
    { texte: "TERUEL", debut: r("Teruel") },
    { texte: "BRUNETE", debut: r("Bruneté") },
    { texte: "EBRO", debut: r("Hébro") },
  ];
  plan("Les noms des batailles", t, (d) => (
    <AbsoluteFill>
      <PlanImage src={`${S}/D24-half-track-guadalajara.jpg`} duree={d} de={{ zoom: 1.05, x: 0.45 }} a={{ zoom: 1.2, x: 0.6, y: 0.62 }} assombrir={0.15} />
      <ListeNoms noms={noms} />
    </AbsoluteFill>
  ));
}
plan("Granell", repere("L'adjoint de Drone"), (d) => (
  <PlanImage src={`${S}/D25-dronne-espagnols.jpg`} duree={d} de={{ zoom: 1.3, x: 0.62, y: 0.45 }} a={{ zoom: 1.4, x: 0.66, y: 0.42 }} />
));
nom("LIEUTENANT AMADO GRANELL", "Adjoint de Dronne", repere("lieutenant Amado") - 0.1, 3.6, "gauche");
{
  const t = repere("La Jeep de Drone");
  plan("La jeep « Mort aux cons »", t, (d) => (
    <PlanImage src={`${S}/D26bis-jeep-mort-aux-cons.jpg`} duree={d} de={{ zoom: 1.04, x: 0.5, y: 0.5 }} a={{ zoom: 1.22, x: 0.47, y: 0.42 }} />
  ));
}
plan("1936 : des Français pour l'Espagne", repere("En 1936, des Français"), (d) => (
  <PlanImage src={`${S}/D21-volontaires-1936.jpg`} duree={d} de={{ zoom: 1.2, x: 0.3 }} a={{ zoom: 1.3, x: 0.25 }} filtre="saturate(0.7)" />
));
plan("1944 : des Espagnols pour Paris", repere("En 1944, ce sont des Espagnols"), (d) => (
  <PlanImage src={`${S}/D24-half-track-guadalajara.jpg`} duree={d} de={{ zoom: 1.3, x: 0.6, y: 0.35 }} a={{ zoom: 1.12, x: 0.5, y: 0.45 }} />
));

// ============================== 21 H 20 : L'HÔTEL DE VILLE =================
plan("La colonne s'élance (clip)", repere("La petite colonne"), (d) => <PlanClip src={`${C}/V4bis-colonne-nuit.mp4`} duree={d} />);
{
  const t = repere("Vers 21h20") - 0.4;
  const debouche = repere("débouche") - t;
  const elements: ElementCarte[] = [
    { type: "point", x: 1090, y: 962, debut: 0, couleur: BLEU },
    { type: "nom", x: 1130, y: 1020, texte: "PORTE D'ITALIE", debut: 0, taille: 36, ancre: "start" },
    { type: "fleche", points: [[1050, 1085], [1090, 965], [1080, 860], [1140, 760], [1170, 690], [1110, 610], [1068, 565]], couleur: BLUE_NUIT, debut: 0.1, duree: Math.max(1.5, debouche), epaisseur: 16 },
    { type: "point", x: 1060, y: 552, debut: debouche, rayon: 16 },
    { type: "nom", x: 1060, y: 505, texte: "HÔTEL DE VILLE", debut: debouche + 0.1, taille: 44 },
    { type: "nom", x: 700, y: 420, texte: "21 H 20", debut: debouche + 0.4, taille: 80, couleur: ROUGE },
  ];
  plan("Carte : la traversée de Paris", t, (d) => (
    <CarteAnimee src={`${K}/C3bis-carte-paris.jpg`} duree={d} de={{ zoom: 1.12, x: 0.56, y: 0.7 }} a={{ zoom: 1.3, x: 0.56, y: 0.55 }} elements={elements} />
  ));
}
plan("Place de l'Hôtel de Ville", repere("Des coups de feu"), (d) => (
  <PlanImage src={`${S}/D28-hotel-de-ville.jpg`} duree={d} de={{ zoom: 1.1 }} a={{ zoom: 1.24, x: 0.45, y: 0.6 }} />
));
plan("Le bourdon de Notre-Dame", repere("Et soudain"), (d) => (
  <PlanImage src={`${S}/D29-cloches.jpg`} duree={d} de={{ zoom: 1.04, x: 0.45 }} a={{ zoom: 1.2, x: 0.4, y: 0.45 }} />
));
plan("Les cloches (clip)", repere("Puis une autre cloche"), (d) => <PlanClip src={`${C}/V5-cloches.mp4`} duree={d} zoom={1.06} />);
plan("Tout Paris comprend", repere("Alors tout Paris comprend"), (d) => (
  <PlanImage src={`${S}/D27bis-colonne-paris-nuit.jpg`} duree={d} de={{ zoom: 1.12 }} a={{ zoom: 1.24, x: 0.6, y: 0.55 }} />
));
plan("Ils parlent espagnol", repere("Les premiers soldats entrés"), (d) => (
  <PlanImage src={`${S}/D24-half-track-guadalajara.jpg`} duree={d} de={{ zoom: 1.08, x: 0.5 }} a={{ zoom: 1.3, x: 0.62, y: 0.55 }} filtre="brightness(0.85)" />
));

// ============================== LE LENDEMAIN ===============================
const tR6 = repere("Le 25 août au matin");
plan("La foule acclame la 2e DB (clip)", tR6, (d) => <PlanClip src={`${C}/V6bis-foule.mp4`} duree={d} />);
cartouche("25 AOÛT 1944", tR6 + 0.2, 3);
plan("La reddition", repere("Dans l'après-midi"), (d) => (
  <PlanImage src={`${S}/D31-reddition.jpg`} duree={d} de={{ zoom: 1.1, x: 0.4 }} a={{ zoom: 1.24, x: 0.35, y: 0.45 }} />
));
nom("GÉNÉRAL VON CHOLTITZ", "Gouverneur militaire de Paris", repere("von Scholtitz") - 0.2, 3.6, "droite");
plan("Devant Leclerc", repere("Devant Leclerc"), (d) => (
  <PlanImage src={`${S}/D31-reddition.jpg`} duree={d} de={{ zoom: 1.3, x: 0.68, y: 0.4 }} a={{ zoom: 1.4, x: 0.7, y: 0.38 }} />
));
plan("La cour de la préfecture (rappel)", repere("la même où"), (d) => (
  <PlanImage src={`${S}/D3-cour-prefecture.jpg`} duree={d} de={{ zoom: 1.08, x: 0.55 }} a={{ zoom: 1.2, x: 0.6, y: 0.4 }} />
));
const tR7 = repere("Le soir, à l'hôtel de ville");
plan("De Gaulle à l'Hôtel de Ville", tR7, (d) => (
  <PlanImage src={`${S}/D32-discours.jpg`} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.15, x: 0.4, y: 0.4 }} />
));
cartouche("HÔTEL DE VILLE, 25 AOÛT 1944", tR7 + 0.3, 3.4);
{
  // Archive : discours de De Gaulle, sous-titré.
  const t0 = repere("Paris Paris outragé");
  const t1 = repere("mais Paris libéré");
  const t2 = repere("libéré par lui");
  const t3 = repere("avec le concours");
  const t4 = repere("avec l'appui");
  const t5 = repere("c'est-à-dire de la France qui");
  const t6 = repere("c'est-à-dire de la seule");
  const t7 = repere("de la France éternelle");
  const tf = fin("France éternelle") + 0.8;
  const st = [
    { texte: "Paris ! Paris outragé ! Paris brisé ! Paris martyrisé !", debut: t0, fin: t1 },
    { texte: "Mais Paris libéré !", debut: t1, fin: t2 },
    { texte: "Libéré par lui-même, libéré par son peuple", debut: t2, fin: t3 },
    { texte: "avec le concours des armées de la France,", debut: t3, fin: t4 },
    { texte: "avec l'appui et le concours de la France tout entière,", debut: t4, fin: t5 },
    { texte: "c'est-à-dire de la France qui se bat,", debut: t5, fin: t6 },
    { texte: "c'est-à-dire de la seule France, de la vraie France,", debut: t6, fin: t7 },
    { texte: "de la France éternelle !", debut: t7, fin: tf },
  ];
  incruster("Sous-titres : De Gaulle", t0 - 0.05, tf - t0 + 0.1, () => (
    <SousTitres morceaux={st.map((m) => ({ ...m, debut: m.debut - t0 + 0.05, fin: m.fin - t0 + 0.05 }))} />
  ));
  // Les plans de l'archive sont posés après les repères, dans l'ordre du temps.
  plan("Discours : De Gaulle", t0 - 0.3, (d) => (
    <PlanImage src={`${S}/D32-discours.jpg`} duree={d} de={{ zoom: 1.25, x: 0.3, y: 0.35 }} a={{ zoom: 1.4, x: 0.28, y: 0.3 }} />
  ));
  plan("Discours : la foule (clip)", t1 - 0.1, (d) => <PlanClip src={`${C}/V6-foule.mp4`} duree={d} depuis={4} dureeClip={8} />);
  plan("Discours : libéré par son peuple", t2, (d) => (
    <PlanImage src={`${S}/D11-barricade.jpg`} duree={d} de={{ zoom: 1.08, x: 0.45 }} a={{ zoom: 1.2, x: 0.55, y: 0.55 }} />
  ));
  plan("Discours : les armées de la France", t3, (d) => (
    <PlanImage src={`${S}/D25-dronne-espagnols.jpg`} duree={d} de={{ zoom: 1.06 }} a={{ zoom: 1.16, x: 0.5, y: 0.45 }} />
  ));
  plan("Discours : la salle", t4, (d) => (
    <PlanImage src={`${S}/D32-discours.jpg`} duree={d} de={{ zoom: 1.05, x: 0.5 }} a={{ zoom: 1.12, x: 0.6, y: 0.5 }} />
  ));
  plan("Discours : la France éternelle", t6, (d) => (
    <PlanImage src={`${S}/D32-discours.jpg`} duree={d} de={{ zoom: 1.3, x: 0.3, y: 0.4 }} a={{ zoom: 1.55, x: 0.28, y: 0.3 }} />
  ));
}

// ============================== APRÈS LE DISCOURS ==========================
plan("Pas un mot sur les Américains", repere("Pas un mot sur les Américains"), (d) => (
  <Portrait duree={d} src={`${P}/P6-degaulle-expressions.jpg`} zone={[0.664, 0.05, 0.954, 0.94]} fond={fondFlou("D32-discours")} cote="droite" />
));
plan("Message à Washington", repere("mais aussi à Washington"), (d) => (
  <Portrait duree={d} src={`${P}/P9-roosevelt.jpg`} zone={[0.558, 0.08, 0.918, 0.93]} fond={fondFlou("D5-billets")} cote="gauche" />
));
plan("La France se gouvernera seule", repere("La France est libérée"), (d) => (
  <PlanImage src={`${S}/D10-prise-prefecture.jpg`} duree={d} de={{ zoom: 1.3, x: 0.5, y: 0.3 }} a={{ zoom: 1.12, x: 0.5, y: 0.4 }} />
));
plan("Les billets disparaissent", repere("Quelques jours plus tard"), (d) => (
  <PlanImage src={`${S}/D5-billets.jpg`} duree={d} de={{ zoom: 1.1 }} a={{ zoom: 1.0 }} filtre="saturate(0.5) brightness(0.8)" />
));

// ============================== LE DÉFILÉ DU 29 AOÛT ======================
plan("Le défilé américain", repere("Mais la bataille des images"), (d) => (
  <PlanImage src={`${S}/D33-americains-arc.jpg`} duree={d} de={{ zoom: 1.04 }} a={{ zoom: 1.2, x: 0.5, y: 0.4 }} />
));
cartouche("29 AOÛT 1944, CHAMPS-ÉLYSÉES", repere("Le 29 août") + 0.2, 4);
plan("Le photographe", repere("Officiellement"), (d) => (
  <PlanImage src={`${S}/D33-americains-arc.jpg`} duree={d} de={{ zoom: 1.35, x: 0.38, y: 0.7 }} a={{ zoom: 1.45, x: 0.36, y: 0.68 }} />
));
{
  const t = repere("Mais les photographes");
  const leg = repere("défilé de la victoire") - t;
  plan("La photo « Victory parade »", t, (d) => (
    <PhotoAgence duree={d} src={`${S}/D33-americains-arc.jpg`} legende="« VICTORY PARADE », PARIS, AUG. 29, 1944" debutLegende={leg} />
  ));
}
plan("Chacun sa version", repere("Chacun gardera"), (d) => (
  <PlanImage src={`${S}/D30-foule.jpg`} duree={d} de={{ zoom: 1.2, x: 0.6 }} a={{ zoom: 1.1, x: 0.5 }} />
));

// ============================== LA CHUTE ===================================
plan("La Nueve continue la guerre", repere("Pour les hommes de la Noébé"), (d) => (
  <PlanImage src={`${S}/D34-nueve-automne.jpg`} duree={d} de={{ zoom: 1.04, x: 0.45 }} a={{ zoom: 1.16, x: 0.42, y: 0.45 }} />
));
{
  const t = repere("Franco restera");
  const elements: ElementCarte[] = [
    { type: "zone", points: ESPAGNE, couleur: "#3A3530", debut: 0.2, opacite: 0.45 },
    { type: "nom", x: 640, y: 700, texte: "ESPAGNE", debut: 0.4, taille: 74 },
    { type: "nom", x: 640, y: 800, texte: "Franco au pouvoir, 1939 – 1975", debut: 0.9, italique: true, couleur: ROUGE, taille: 48 },
  ];
  plan("Carte : Franco jusqu'en 1975", t, (d) => (
    <CarteAnimee src={`${K}/C4bis-carte-retirada.jpg`} duree={d} de={{ zoom: 1.08, x: 0.4, y: 0.6 }} a={{ zoom: 1.04 }} elements={elements} />
  ));
}
plan("Ils ne reverront pas leur pays", repere("La plupart des hommes"), (d) => (
  <PlanImage src={`${P}/P11-nueve-visages.jpg`} duree={d} de={{ zoom: 1.04 }} a={{ zoom: 1.14, x: 0.72, y: 0.42 }} filtre="grayscale(0.6)" />
));
plan("Hommage", repere("Longtemps oubliés"), (d) => (
  <PlanImage src={`${S}/D35-jardin-aujourdhui.jpg`} duree={d} de={{ zoom: 1.08, x: 0.55, y: 0.45 }} a={{ zoom: 1.24, x: 0.34, y: 0.68 }} />
));
cartouche("JARDIN DES COMBATTANTS-DE-LA-NUEVE, PARIS", repere("un jardin porte") - 0.2, 4.6);

// ============================== SORTIE =====================================
plan("La prochaine fois", repere("Alors, la prochaine fois"), (d) => (
  <PlanImage src={`${S}/D35-jardin-aujourdhui.jpg`} duree={d} de={{ zoom: 1.3, x: 0.55, y: 0.35 }} a={{ zoom: 1.1, x: 0.5, y: 0.45 }} />
));
plan("Aux résistants", repere("Aux résistants"), (d) => (
  <PlanImage src={`${S}/D10-prise-prefecture.jpg`} duree={d} de={{ zoom: 1.08 }} a={{ zoom: 1.16, x: 0.4 }} />
));
plan("À Callet et Mantoux", repere("A Calais et Mantoux"), (d) => (
  <PlanImage src={`${P}/P13-callet-mantoux.jpg`} duree={d} de={{ zoom: 1.04 }} a={{ zoom: 1.1 }} />
));
{
  const t = repere("A leur message");
  const r = (p: string) => repere(p) - t;
  const tenez = r("Tenez");
  const bon = r("bon");
  const arrivons = r("arrivons");
  plan("Le message (fin)", t, (d) => (
    <SceneMessage
      duree={d}
      mots={[
        { texte: "Tenez", debut: tenez, ligne: 0 },
        { texte: "bon.", debut: bon, ligne: 0 },
        { texte: "Nous", debut: arrivons - 0.25, ligne: 1 },
        { texte: "arrivons.", debut: arrivons, ligne: 1 },
        { texte: "Leclerc", debut: arrivons + 0.5, ligne: 2 },
      ]}
    />
  ));
}
plan("À Leclerc", repere("A Leclerc"), (d) => (
  <Portrait duree={d} src={`${P}/P4bis-leclerc-expressions.jpg`} zone={[0.669, 0.1, 0.959, 0.92]} fond={fondFlou("D20-leclerc-dronne")} cote="droite" />
));
plan("À Dronne et ses Espagnols", repere("A Dronne"), (d) => (
  <PlanImage src={`${S}/D25-dronne-espagnols.jpg`} duree={d} de={{ zoom: 1.12, x: 0.5 }} a={{ zoom: 1.02 }} />
));
plan("Fin", repere("Si vous voulez découvrir"), (d) => <EcranFin duree={d} fond={`${S}/D28-hotel-de-ville.jpg`} />, 0.8);

// ---------------------------------------------------------------------------
const FIN_VOIX = mots[mots.length - 1].fin;
const video = (t: number) => DEBUT + t + (t >= COUPURE ? GENERIQUE : 0);
export const DUREE_TOTALE = video(FIN_VOIX) + 18; // écran de fin YouTube
/** Durée du test de l'accroche : accroche, générique, puis 2 secondes. */
export const DUREE_TEST_ACCROCHE = video(COUPURE) + GENERIQUE + 2;

// ---------------------------------------------------------------------------
// Musique (YouTube Audio Library). Niveaux mesurés (LUFS intégrés) de chaque morceau :
// −31 LUFS sous la voix, −18 LUFS quand elle se tait. Pas de musique sous De Gaulle.
// ---------------------------------------------------------------------------
const M = `${D}/musique`;
const niveaux = (lufs: number) => ({ sousVoix: gain(lufs, -31), seule: gain(lufs, -18) });
/** Musique très discrète (la Marseillaise autour du discours). */
const legere = (lufs: number) => ({ sousVoix: gain(lufs, -37), seule: gain(lufs, -29) });
const pistes: Piste[] = (() => {
  const r = creerReperes(mots);
  const soulevement = video(r.repere("Début août")) - 1;
  const faitAccompli = video(r.repere("devant le fait accompli")) - 1;
  const nueve = video(r.repere("Tout le monde")) - 4; // « Dronne commande la neuvième compagnie… »
  const colonne = video(r.repere("La petite colonne")) - 1;
  const soudain = video(r.repere("Et soudain"));
  const lendemain = video(r.repere("Le 25 août au matin")) - 0.5;
  const deGaulle = video(r.repere("Paris outragé")) - 1.5;
  const apres = video(r.repere("Pas un mot sur les Américains")) - 0.5;
  const defile = video(r.repere("Mais la bataille des images")) - 0.8;
  return [
    // Accroche, générique, l'enjeu : tension qui monte.
    { nom: "The New Order", src: `${M}/aaron-kenny-the-new-order.wav`, debut: 0, fin: soulevement + 2, fonduEntree: 1, fonduSortie: 3, ...niveaux(-11.2) },
    // Paris se soulève, de Gaulle contre Eisenhower.
    { nom: "The Battle of 1066 (insurrection)", src: `${M}/patrick-patrikios-the-battle-of-1066.wav`, debut: soulevement, fin: faitAccompli + 2, fonduEntree: 2.5, fonduSortie: 3, ...niveaux(-15.7) },
    // Le fait accompli, la course, Dronne reçoit l'ordre.
    { nom: "Final Boss (la course)", src: `${M}/myuu-final-boss.wav`, debut: faitAccompli, fin: nueve + 2, fonduEntree: 2, fonduSortie: 3, ...niveaux(-11.7) },
    // Les hommes de la Nueve : l'histoire des républicains espagnols.
    { nom: "The Battle of 1066 (la Nueve)", src: `${M}/patrick-patrikios-the-battle-of-1066.wav`, debut: nueve, fin: colonne + 1.5, depuis: 25, fonduEntree: 2.5, fonduSortie: 2, ...niveaux(-15.7) },
    // La colonne fonce vers l'Hôtel de Ville.
    { nom: "Final Boss (la colonne)", src: `${M}/myuu-final-boss.wav`, debut: colonne, fin: soudain + 1.2, depuis: 60, fonduEntree: 1, fonduSortie: 1.5, ...niveaux(-11.7) },
    // « Et soudain » : les cloches de Paris (bruitage), jusqu'au lendemain.
    { nom: "Cloches (bruitage)", src: `${D}/bruitages/cloches.wav`, debut: soudain - 0.2, fin: lendemain + 2, depuis: 1, fonduEntree: 0.4, fonduSortie: 2.5, sousVoix: gain(-17.2, -27), seule: gain(-17.2, -19) },
    // Le 25 août : la Marseillaise, très légère, jusqu'au discours.
    { nom: "La Marseillaise", src: `${M}/la-marseillaise.wav`, debut: lendemain, fin: deGaulle, fonduEntree: 3, fonduSortie: 2.5, ...legere(-16.5) },
    // Après le discours : la Marseillaise revient, plus discrète.
    { nom: "La Marseillaise (reprise)", src: `${M}/la-marseillaise.wav`, debut: apres, fin: defile + 1.5, depuis: 40, fonduEntree: 3, fonduSortie: 2, ...legere(-16.5) },
    // Le défilé, la chute, la fin.
    { nom: "The Awakening", src: `${M}/patrick-patrikios-the-awakening.wav`, debut: defile, fin: DUREE_TOTALE, fonduEntree: 3, fonduSortie: 4, ...niveaux(-11.2) },
  ];
})();
const parole = creerParole(mots.map((m) => ({ debut: video(m.debut), fin: video(m.fin) })));

export const LiberationParis: React.FC = () => {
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
          <Generique duree={GENERIQUE} titre="LA LIBÉRATION DE PARIS" sousTitre="24 – 25 août 1944" />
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
        <Audio src={staticFile(VOIX)} />
      </Sequence>
      <Sequence name="Voix (suite)" from={f(DEBUT + COUPURE + GENERIQUE)}>
        <Audio src={staticFile(VOIX)} trimBefore={f(COUPURE)} />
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
