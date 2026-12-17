import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Poussiere, Vignettage } from "../charte/Ambiance";
import { PlanImage, type Cadre } from "../charte/Plans";
import { creerParole, gain, Musique, type Piste } from "../charte/Musique";
import { Cartouche, Compteur, NomPersonnage, type Mot } from "../charte/Textes";
import { borne, chargerPolices, couleurs } from "../charte/theme";
import { SceneCitation } from "../bir-hakeim/scenes";
import { CartePlateau, CarteRegion } from "./cartes";
import type { Camera } from "./CarteImage";
import { mots } from "./mots";
import { BULLETIN, COUPURE, FIN_VOIX, PHRASE, R } from "./reperes";
import { Bilan, Clip, EcranFin, Generique, GrosTexte, Rapport, ScenePhrase, SceneBuste } from "./scenes";

chargerPolices();

const D = "auerstaedt";
const CL = `${D}/clips`;
const img = (nom: string) => `${D}/${nom}.jpg`;

/** Images ajoutées en v2. */
const IMG = {
  D28: "D28-charges-successives",
  D29: "D29-charge-prince-guillaume",
  D30: "D30-soldats-epuises",
  D31: "D31-prussiens-sans-chefs",
};

// Temps de la vidéo : la voix commence après DEBUT s ; un générique est inséré après l'accroche.
const DEBUT = 0.6;
const GENERIQUE = 4.5;
const FIN_ECRAN = 15;
const FONDU = 0.35;

type Plan = { debut: number; rendu: (duree: number) => React.ReactNode; nom: string; fondu?: number };
type Incrustation = { debut: number; duree: number; rendu: (duree: number) => React.ReactNode; nom: string };
const plans: Plan[] = [];
const incrustations: Incrustation[] = [];
const plan = (nom: string, debut: number, rendu: Plan["rendu"], fondu?: number) => plans.push({ nom, debut, rendu, fondu });
const incruster = (nom: string, debut: number, duree: number, rendu: Incrustation["rendu"]) => incrustations.push({ nom, debut, duree, rendu });

/** Image fixe avec mouvement de caméra. */
const image = (nom: string, debut: number, src: string, de: Cadre = { zoom: 1.05 }, a: Cadre = { zoom: 1.15 }, assombrir = 0) =>
  plan(nom, debut, (d) => <PlanImage src={img(src)} duree={d} de={de} a={a} assombrir={assombrir} />);
const clip = (nom: string, debut: number, src: string, depuis = 0, jusqua = 7.9, cadre?: Cadre) =>
  plan(nom, debut, (d) => <Clip src={`${CL}/${src}.mp4`} duree={d} depuis={depuis} jusqua={jusqua} cadre={cadre} />);
const buste = (nom: string, debut: number, perso: string, fond: string, cote: "gauche" | "droite" = "droite", largeur?: number) =>
  plan(nom, debut, (d) => <SceneBuste duree={d} fond={img(fond)} nom={perso} cote={cote} largeur={largeur} />);
const plateau = (nom: string, debut: number, camera: Omit<Camera, "t">[], temps?: number[]) =>
  plan(nom, debut, () => <CartePlateau debut={debut} camera={camera.map((c, i) => ({ ...c, t: temps ? temps[i] : debut + i * 3 }))} />);
const region = (nom: string, debut: number, camera: Camera[]) => plan(nom, debut, () => <CarteRegion debut={debut} camera={camera} />);
const cartouche = (texte: string, debut: number, duree = 3.4) => incruster(`Cartouche ${texte}`, debut, duree, (d) => <Cartouche texte={texte} duree={d} />);
const nom = (n: string, role: string, debut: number, duree = 4, cote: "gauche" | "droite" = "gauche") =>
  incruster(`Nom ${n}`, debut, duree, (d) => (
    <Disparition duree={d}>
      <NomPersonnage nom={n} role={role} cote={cote} />
    </Disparition>
  ));
const compteur = (valeur: number, legende: string, debut: number, duree: number, couleur?: string) =>
  incruster(`Compteur ${legende}`, debut, duree, (d) => (
    <Disparition duree={d}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <Compteur valeur={valeur} legende={legende} couleur={couleur} />
      </AbsoluteFill>
    </Disparition>
  ));
const texte = (t: string, sous: string | undefined, debut: number, duree: number, couleur?: string) =>
  incruster(`Texte ${t}`, debut, duree, (d) => <GrosTexte duree={d} texte={t} sous={sous} couleur={couleur} />);

const Disparition: React.FC<{ duree: number; children: React.ReactNode }> = ({ duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: interpolate(frame, [(duree - 0.5) * fps, duree * fps], [1, 0], borne) }}>{children}</AbsoluteFill>;
};

/** Mots relatifs au début d'un plan, avec les corrections d'orthographe de la transcription. */
const corriger: Record<string, string> = { "obstinée.": "obstiné.", "cela.": "ceux-là.", "voix": "voit", "lieux,": "lieues," };
const relatifs = (m: Mot[], t0: number) =>
  m.map((x) => ({ ...x, mot: (corriger[x.mot.trim()] ?? x.mot).replace(/[«»"]/g, "").trim(), debut: x.debut - t0, fin: x.fin - t0 })).filter((x) => x.mot);

// =============================== ACCROCHE ==================================
clip("Feux d'Iéna", R.soir, "V1-feux-de-camp");
cartouche("IÉNA — 14 OCTOBRE 1806, LE SOIR", R.soir + 0.4, 3.8);
clip("Le message", R.officier, "V9-message-nuit", 0, 5);
image("Deux armées", R.km, "D13-brouillard-leve", { zoom: 1.25, x: 0.5, y: 0.55 }, { zoom: 1.05 });
buste("Napoléon doute", R.croitPas, "napoleon-doute", "D1-message-nuit", "droite", 560);
nom("NAPOLÉON", "Empereur des Français", R.croitPas + 0.2, 3.6);
incruster("Il voit double", R.votre - 0.2, R.trompait - R.votre + 0.2, (d) => (
  <Disparition duree={d}>
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-start", padding: "0 0 200px 140px" }}>
      <div style={{ fontFamily: "EB Garamond", fontStyle: "italic", fontWeight: 500, fontSize: 64, color: couleurs.parchemin, textShadow: `0 2px 18px ${couleurs.cendre}` }}>
        « Votre maréchal voit double ! »
      </div>
    </AbsoluteFill>
  </Disparition>
));
buste("Davout", R.trompait, "davout-determine", "D13-brouillard-leve", "gauche", 600);
clip("L'assaut", R.ceJour, "V6-assaut", 0, 7.9, { zoom: 1.06 });
plateau("Auerstaedt", R.jouee, [{ zoom: 1.0, x: 0.5, y: 0.5 }, { zoom: 1.12, x: 0.55, y: 0.5 }], [R.jouee, R.homme]);
cartouche("AUERSTAEDT — À 20 KM D'IÉNA", R.jouee + 0.3, 2.3);
buste("Un homme oublié", R.homme, "davout-calme", "D2-inspection", "droite", 600);
const FIN_ACCROCHE = COUPURE;

// ================================ L'HOMME ==================================
image("L'inspection", R.louis, "D2-inspection", { zoom: 1.05 }, { zoom: 1.15, x: 0.4 });
nom("LOUIS-NICOLAS DAVOUT", "Maréchal d'Empire · 3e corps", R.louis + 0.3, 4.4);
buste("Chauve et myope", R.chauve, "davout-tete-nue", "D2-inspection", "droite", 600);
image("Rigoureux", R.personne, "D2-inspection", { zoom: 1.3, x: 0.65, y: 0.5 }, { zoom: 1.12, x: 0.55 });
image("Ses hommes", R.sesHommes, "D5-marche-foret", { zoom: 1.1, x: 0.4 }, { zoom: 1.2, x: 0.6 });
image("Le bâton", R.en1804, "D3-baton-marechal", { zoom: 1.2, y: 0.45 }, { zoom: 1.05 });
cartouche("1804 — MARÉCHAL D'EMPIRE", R.en1804 + 0.4, 3.6);

// ================================ LE PIÈGE =================================
image("La parade prussienne", R.automne - 0.6, "D4-parade-prusse", { zoom: 1.05, x: 0.3 }, { zoom: 1.18, x: 0.65 });
cartouche("AUTOMNE 1806", R.automne - 0.3, 3);
image("La Grande Armée", R.fonce, "D5-marche-foret", { zoom: 1.2, x: 0.7 }, { zoom: 1.05, x: 0.4 });
clip("Les feux de camp", R.le13, "V1-feux-de-camp");
cartouche("13 OCTOBRE — HAUTEURS D'IÉNA", R.le13 + 0.3, 3.6);
buste("Napoléon certain", R.certain, "napoleon-calme", "D6-feux-de-camp", "droite", 560);
region("Le piège", R.pieger - 0.2, [
  { t: R.pieger, zoom: 1.0, x: 0.5, y: 0.5 },
  { t: R.detour, zoom: 1.1, x: 0.6, y: 0.42 },
  { t: R.mission + 2, zoom: 1.15, x: 0.55, y: 0.45 },
]);
buste("Napoléon s'est trompé", R.trompe, "napoleon-doute", "D6-feux-de-camp", "droite", 560);
region("Le vrai rapport de forces", R.devantLui, [
  { t: R.devantLui, zoom: 1.05, x: 0.45, y: 0.6 },
  { t: R.gros, zoom: 1.0, x: 0.5, y: 0.5 },
]);
image("La colonne prussienne", R.gros + 0.6, "D8-colonne-prussienne", { zoom: 1.05 }, { zoom: 1.18, x: 0.6 });
compteur(60000, "PRUSSIENS", R.gros + 1.2, 2.6, couleurs.braise);
buste("Le roi de Prusse", R.roi1, "roi", "D8-colonne-prussienne", "droite", 560);
nom("FRÉDÉRIC-GUILLAUME III", "Roi de Prusse", R.roi1 + 0.2, 1.6);
region("Sur la route de Davout", R.marche, [
  { t: R.marche, zoom: 1.05, x: 0.4, y: 0.35 },
  { t: R.routeDavout + 1, zoom: 1.35, x: 0.48, y: 0.25 },
]);

// ============================== LE BROUILLARD ==============================
region("L'aube", R.aube - 0.3, [
  { t: R.aube, zoom: 1.35, x: 0.48, y: 0.25 },
  { t: R.franchissent, zoom: 1.9, x: 0.74, y: 0.27 },
]);
cartouche("14 OCTOBRE 1806 — L'AUBE", R.aube + 0.3, 3.6);
clip("Le pont de Kösen", R.franchissent, "V2-pont-brouillard");
plateau("La montée", R.grimpe - 0.3, [
  { zoom: 1.7, x: 0.8, y: 0.62 },
  { zoom: 1.75, x: 0.8, y: 0.64 },
  { zoom: 1.08, x: 0.5, y: 0.5 },
  { zoom: 1.1, x: 0.5, y: 0.5 },
  { zoom: 1.4, x: 0.6, y: 0.52 },
], [R.grimpe, R.reculent, R.devant + 1.5, R.tete, R.gudin + 1.2]);
clip("Les cavaliers dans la brume", R.soudain, "V3-cavaliers-brume", 0, 6);
buste("Blücher", R.general - 0.3, "blucher-crie", "D10-cavaliers-brume", "droite", 600);
nom("GEBHARD VON BLÜCHER", "Général de cavalerie prussien", R.general, 1.8);
buste("Gudin", R.gudinNa, "gudin", "D11-carre-baionnettes", "gauche", 520);
nom("CHARLES-ÉTIENNE GUDIN", "Général de division · 3e corps", R.gudinNa + 0.2, 1.6, "droite");
plateau("Les carrés", R.former, [
  { zoom: 1.35, x: 0.42, y: 0.52 },
  { zoom: 1.4, x: 0.44, y: 0.52 },
], [R.former, R.carres + 0.6]);
image("Mur de baïonnettes", R.unCarre, "D11-carre-baionnettes", { zoom: 1.03 }, { zoom: 1.28, x: 0.48, y: 0.58 });
clip("La charge", R.chevaux, "V8-charge-carres", 0, 3);
plan("La charge se brise", R.seBrise - 0.3, (d) => (
  <AbsoluteFill>
    <PlanImage src={img("D12-charge-carres")} duree={d} de={{ zoom: 1.05 }} a={{ zoom: 1.3, x: 0.4, y: 0.45 }} />
    <Poussiere nombre={40} vent={1} />
  </AbsoluteFill>
));
plateau("Autour des carrés", R.tournent, [{ zoom: 1.3, x: 0.44, y: 0.52 }, { zoom: 1.35, x: 0.45, y: 0.52 }], [R.tournent, R.chevalBlucher]);
buste("Le cheval de Blücher", R.chevalBlucher, "blucher-sombre", "D10-cavaliers-brume", "droite", 560);
image("Les charges se succèdent", R.succedent, IMG.D28, { zoom: 1.15, x: 0.6 }, { zoom: 1.05, x: 0.4 });
plateau("Le reflux", R.refluer, [{ zoom: 1.3, x: 0.44, y: 0.52 }, { zoom: 1.1, x: 0.45, y: 0.5 }], [R.refluer, R.seLeve]);
clip("Le brouillard se lève", R.seLeve, "V4-brouillard-leve", 2.7, 6.5);
plateau("Une seule division", R.seule, [{ zoom: 1.1, x: 0.45, y: 0.5 }, { zoom: 1.18, x: 0.42, y: 0.5 }], [R.seule, R.espoir]);
texte("1 DIVISION", "FACE À TOUTE L'ARMÉE PRUSSIENNE", R.seule + 0.4, R.espoir - R.seule - 0.4, couleurs.or);

// ========================== BERNADOTTE NE VIENT PAS ========================
region("Bernadotte tout près", R.espoir - 0.2, [
  { t: R.espoir, zoom: 1.2, x: 0.6, y: 0.3 },
  { t: R.toutPres + 2, zoom: 1.3, x: 0.68, y: 0.3 },
]);
buste("Bernadotte", R.ordres, "bernadotte-1", "D14-bernadotte-part", "droite", 560);
nom("JEAN-BAPTISTE BERNADOTTE", "Maréchal d'Empire · 1er corps", R.ordres + 0.2, 2.3);
image("Les messagers", R.messagers, "D7-colonne-nuit", { zoom: 1.1 }, { zoom: 1.2, x: 0.6 });
buste("Bernadotte refuse", R.refuse - 1.1, "bernadotte-2", "D14-bernadotte-part", "droite", 560);
region("Vers le sud", R.prefere, [
  { t: R.prefere, zoom: 1.2, x: 0.7, y: 0.4 },
  { t: R.sud1 + 2, zoom: 1.15, x: 0.66, y: 0.45 },
]);
image("Bernadotte s'éloigne", R.rivalite, "D14-bernadotte-part", { zoom: 1.05 }, { zoom: 1.18, x: 0.55 });
image("Seul", R.nullePart, "D13-brouillard-leve", { zoom: 1.15 }, { zoom: 1.25, x: 0.45 }, 0.35);
incruster("26 000 contre 60 000", R.nullePart + 0.2, R.dixH - R.nullePart - 0.2, (d) => (
  <Rapport duree={d} a={{ chiffre: "26 000", texte: "FRANÇAIS" }} b={{ chiffre: "60 000", texte: "PRUSSIENS" }} tB={R.unContre - R.nullePart - 0.2} />
));

// ================================ LA PHRASE ================================
clip("Hassenhausen en flammes", R.dixH, "V10-village-flammes", 0, 7.9, { zoom: 1.03 });
cartouche("HASSENHAUSEN — 10 HEURES", R.dixH + 0.3, 3.4);
image("Sans relâche", R.attaquent, "D18-lignes-prussiennes", { zoom: 1.1, x: 0.4 }, { zoom: 1.2, x: 0.6 });
clip("Davout parcourt la ligne", R.parcourt, "V7-davout-chapeau", 0, 5.5, { zoom: 1.25, x: 0.3, y: 0.45 });
image("Le bicorne", R.arrete, "D17-bicorne", { zoom: 1.2 }, { zoom: 1.08 });
{
  const t = R.grandFred - 0.4;
  const citation = relatifs(PHRASE, t);
  plan("La phrase", t, (d) => <ScenePhrase duree={d} citation={citation} />, 0.6);
}
image("Pour ces hommes", R.pourCes, "D16-davout-chapeau-retouche", { zoom: 1.7, x: 0.27, y: 0.38 }, { zoom: 1.0 });

// ============================== LE RETOURNEMENT ============================
plateau("Les deux plans", R.plateauP - 0.3, [
  { zoom: 1.05, x: 0.5, y: 0.5 },
  { zoom: 1.05, x: 0.5, y: 0.5 },
  { zoom: 1.15, x: 0.58, y: 0.52 },
], [R.plateauP, R.celuiDe, R.boucher + 1]);
image("Une cible parfaite", R.carresGudin, "D11-carre-baionnettes", { zoom: 1.2, x: 0.55 }, { zoom: 1.1 }, 0.1);
image("L'infanterie prussienne", R.infanterie, "D18-lignes-prussiennes", { zoom: 1.03 }, { zoom: 1.25, x: 0.52, y: 0.5 });
buste("Friant", R.friant - 0.4, "friant", "D19-friant-bois", "droite", 520);
nom("LOUIS FRIANT", "Général de division · 3e corps", R.friant, 1.7);
image("Friant dans le bois", R.friant + 1.9, "D19-friant-bois", { zoom: 1.05 }, { zoom: 1.15, x: 0.6 });
plateau("Friant par le nord", R.bataillons, [
  { zoom: 1.3, x: 0.62, y: 0.38 },
  { zoom: 1.35, x: 0.52, y: 0.3 },
  { zoom: 1.3, x: 0.45, y: 0.32 },
], [R.bataillons, R.poppel, R.flanc + 1]);
buste("Brunswick", R.melee, "brunswick", "D20-brunswick-retouche", "droite", 540);
nom("DUC DE BRUNSWICK", "Commandant en chef prussien · 71 ans", R.melee + 0.3, 3);
image("Brunswick frappé", R.balle, "D20-brunswick-retouche", { zoom: 1.3, x: 0.5, y: 0.55 }, { zoom: 1.05 });
plateau("La vague du sud", R.onzeH - 0.2, [
  { zoom: 1.1, x: 0.5, y: 0.55 },
  { zoom: 1.35, x: 0.48, y: 0.66 },
  { zoom: 1.35, x: 0.52, y: 0.64 },
], [R.onzeH, R.vague, R.passent + 1]);
cartouche("11 HEURES", R.onzeH + 0.2, 2.6);
buste("Morand", R.morand, "morand", "D21-batterie", "gauche", 520);
nom("CHARLES-ANTOINE MORAND", "Général de division · 3e corps", R.morand + 0.3, 2.8, "droite");
plateau("Morand débouche", R.morand + 2.6, [
  { zoom: 1.3, x: 0.62, y: 0.68 },
  { zoom: 1.4, x: 0.52, y: 0.72 },
], [R.morand + 2.6, R.pleinChamp + 1]);
clip("La charge du prince", R.charge2, "V8-charge-carres", 0, 3);
image("Comme une vague", R.brise2, IMG.D29, { zoom: 1.15, x: 0.6 }, { zoom: 1.05 });
plateau("Les escadrons refluent", R.refluent, [
  { zoom: 1.4, x: 0.48, y: 0.72 },
  { zoom: 1.3, x: 0.42, y: 0.68 },
], [R.refluent, R.laHaut]);
clip("Les canons du Sonnenberg", R.laHaut, "V5-batterie", 0, 4.5, { zoom: 1.08 });
clip("Six heures de combat", R.midi, "V12-soldats-epuises", 0, 7.9, { zoom: 1.03 });
cartouche("MIDI", R.midi + 0.2, 2.4);
buste("Tenir", R.nimporte, "davout-calme", "D16-davout-chapeau-retouche", "droite", 600);
buste("Regarder en face", R.regarde, "davout-determine", "D16-davout-chapeau-retouche", "droite", 600);
image("Brunswick à terre", R.brunswickTerre, "D20-brunswick-retouche", { zoom: 1.4, x: 0.5, y: 0.55 }, { zoom: 1.3, x: 0.5 }, 0.2);
buste("Le roi hésite", R.roiHesite, "roi", "D8-colonne-prussienne", "droite", 560);
image("La réserve", R.desMilliers, "D8-colonne-prussienne", { zoom: 1.05, x: 0.4 }, { zoom: 1.15, x: 0.6 });
image("Sans chefs", R.prive, IMG.D31, { zoom: 1.05 }, { zoom: 1.18, x: 0.5 });
buste("Le pari", R.pari, "davout-determine", "D22-assaut", "gauche", 600);
buste("L'ordre", R.midiDemi, "davout-crie", "D22-assaut", "gauche", 600);
clip("Toute la ligne attaque", R.toute - 0.2, "V6-assaut");
plateau("L'attaque générale", R.morandDescend, [
  { zoom: 1.2, x: 0.42, y: 0.5 },
  { zoom: 1.15, x: 0.38, y: 0.5 },
], [R.morandDescend, R.devantAssaut]);
image("Persuadés", R.devantAssaut, "D22-assaut", { zoom: 1.05 }, { zoom: 1.18, x: 0.6 });
clip("La débandade", R.retraite, "V13-deroute", 0, 3.4, { zoom: 1.03 });
plateau("Jusqu'à Eckartsberga", R.finAM, [
  { zoom: 1.1, x: 0.4, y: 0.5 },
  { zoom: 1.3, x: 0.25, y: 0.38 },
], [R.finAM, R.fuite]);
cartouche("FIN D'APRÈS-MIDI", R.finAM + 0.3, 2.8);
clip("La fuite vers Weimar", R.fuite, "V13-deroute", 5.1, 7.9, { zoom: 1.03 });
plan("Frédéric n'existe plus", R.nExiste, (d) => <PlanImage src={img("D4-parade-prusse")} duree={d} de={{ zoom: 1.15 }} a={{ zoom: 1.05 }} assombrir={0.35} filtre="grayscale(0.7) sepia(0.3)" />);
image("Le soir", R.prix, "D24-soir-hauteurs", { zoom: 1.05 }, { zoom: 1.15, x: 0.55 }, 0.25);
texte("1 SUR 4", "DES HOMMES DE DAVOUT EST TOMBÉ", R.unSur4 + 0.2, R.perdu - R.unSur4 - 0.3, couleurs.braise);
incruster("Bilan prussien", R.perdu, R.soirLa - R.perdu, (d) => (
  <Bilan
    duree={d}
    lignes={[
      { a: 0.6, chiffre: "10 000", texte: "TUÉS OU BLESSÉS" },
      { a: R.prisonniers - R.perdu, chiffre: "3 000", texte: "PRISONNIERS" },
      { a: R.canons - R.perdu, chiffre: "+ DE 100", texte: "CANONS" },
    ]}
  />
));

// ============================ CE QUE ÇA A CHANGÉ ===========================
buste("Napoléon croit encore", R.soirLa, "napoleon-calme", "D6-feux-de-camp", "droite", 560);
buste("Une nuit pour comprendre", R.nuit, "napoleon-doute", "D6-feux-de-camp", "droite", 560);
clip("Le bulletin", R.lendemain, "V14-bulletin", 2.8, 7.9, { zoom: 1.03 });
{
  const t = R.surNotre - 0.3;
  const m = relatifs(BULLETIN, t);
  plan("Le texte du bulletin", t, (d) => <SceneCitation duree={d} mots={m} auteur="5e BULLETIN DE LA GRANDE ARMÉE" fond={img("D25-bulletin")} />);
}
clip("Berlin", R.geste, "V11-berlin", 0, 7.9, { zoom: 1.03 });
cartouche("BERLIN — 25 OCTOBRE 1806", R.corpsBerlin + 0.5, 3.6);
buste("Et Bernadotte ?", R.etBernadotte, "bernadotte-2", "D14-bernadotte-part", "droite", 560);
buste("Duc d'Auerstaedt", R.duc, "davout-calme", "D24-soir-hauteurs", "droite", 600);
nom("DUC D'AUERSTAEDT", "1808", R.duc + 0.8, 3);
image("Le maréchal de fer", R.fer, "D2-inspection", { zoom: 1.25, x: 0.5, y: 0.45 }, { zoom: 1.1 });
buste("Jamais vaincu", R.jamais, "davout-determine", "D2-inspection", "gauche", 600);
image("Waterloo", R.waterloo, "D27-davout-1815", { zoom: 1.05 }, { zoom: 1.18, x: 0.5, y: 0.45 });
cartouche("PARIS — JUIN 1815", R.waterloo + 0.3, 3.4);
image("Le destin de l'Europe", R.choix, "D27-davout-1815", { zoom: 1.3, x: 0.5, y: 0.4 }, { zoom: 1.4, x: 0.5, y: 0.4 }, 0.2);

// ================================= SORTIE ==================================
image("La prochaine fois", R.prochaine, "D13-brouillard-leve", { zoom: 1.2, x: 0.6 }, { zoom: 1.05 });
clip("Dans le brouillard", R.pensez, "V2-pont-brouillard");
compteur(26000, "HOMMES", R.pensez + 0.9, 2.4);
buste("Le maréchal myope", R.myope, "davout-determine", "D9-pont-kosen", "droite", 620);
plan("Fin", R.abonnez, (d) => <EcranFin duree={d} />, 0.8);

// ---------------------------------------------------------------------------
const video = (t: number) => DEBUT + t + (t >= FIN_ACCROCHE ? GENERIQUE : 0);
export const DUREE_TOTALE = video(FIN_VOIX) + FIN_ECRAN;

// Musique : niveaux mesurés de chaque morceau (LUFS intégrés).
const M = `${D}/musique`;
const niveaux = (lufs: number) => ({ sousVoix: gain(lufs, -31), seule: gain(lufs, -18) });
const pistes: Piste[] = [
  { nom: "War Epic (accroche, Davout, le piège)", src: `${M}/1-war-epic.mp3`, debut: 0, fin: video(R.aube) + 1.5, fonduEntree: 1, fonduSortie: 3, ...niveaux(-13.4) },
  { nom: "War Documentary (le brouillard)", src: `${M}/2-war-documentary.mp3`, debut: video(R.aube) - 0.5, fin: video(R.seule) + 0.2, fonduEntree: 2.5, fonduSortie: 2, ...niveaux(-12.4) },
  { nom: "Emotional (Bernadotte, la crise)", src: `${M}/3-emotional-inspiring.mp3`, debut: video(R.seule), fin: video(R.victoire), fonduEntree: 2.5, fonduSortie: 1.5, ...niveaux(-12.3) },
  { nom: "Heroic Military Trailer (le retournement)", src: `${M}/4a-heroic-military-trailer.mp3`, debut: video(R.pourCes) - 0.4, fin: video(R.pres10) + 5, fonduEntree: 2, fonduSortie: 2.5, ...niveaux(-9.4) },
  // Calé pour que le climax (60 s dans le morceau) tombe sur « Toute la ligne attaque ».
  { nom: "Heroic Glory (la contre-attaque)", src: `${M}/4-heroic-glory.mp3`, debut: video(R.toute) - 60, fin: video(R.toute) + 40.5, fonduEntree: 1.5, fonduSortie: 1.5, ...niveaux(-11.0) },
  { nom: "Dreams from St Helena (la fin)", src: `${M}/5-dreams-from-st-helena.mp3`, debut: video(R.prix) + 5.5, fin: DUREE_TOTALE, depuis: 15, fonduEntree: 3, fonduSortie: 4, ...niveaux(-16.5) },
];
const parole = creerParole(mots.map((m) => ({ debut: video(m.debut), fin: video(m.fin) })));

export const Auerstaedt: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.round(s * fps);
  const finAccroche = video(FIN_ACCROCHE - 0.0001);
  const tries = [...plans].sort((a, b) => a.debut - b.debut);
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      {tries.map((p, i) => {
        const debutV = video(p.debut);
        const finV = i + 1 < tries.length ? video(tries[i + 1].debut) : DUREE_TOTALE;
        const coupe = debutV < finAccroche && finV > finAccroche;
        const duree = (coupe ? finAccroche + FONDU : finV + FONDU) - debutV;
        return (
          <Sequence key={i} name={p.nom} from={f(debutV)} durationInFrames={Math.max(1, f(duree))}>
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
        <Sequence key={`i${i}`} name={x.nom} from={f(video(x.debut))} durationInFrames={Math.max(1, f(x.duree))}>
          {x.rendu(x.duree)}
        </Sequence>
      ))}
      <Vignettage />
      <Grain />
      <Musique pistes={pistes} parole={parole} />
      <Sequence name="Voix (accroche)" from={f(DEBUT)} durationInFrames={f(FIN_ACCROCHE)}>
        <Audio src={staticFile(`${D}/voix.wav`)} />
      </Sequence>
      <Sequence name="Voix (suite)" from={f(DEBUT + FIN_ACCROCHE + GENERIQUE)}>
        <Audio src={staticFile(`${D}/voix.wav`)} trimBefore={f(FIN_ACCROCHE)} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Fondu: React.FC<{ actif: boolean; duree: number; children: React.ReactNode }> = ({ actif, duree, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: actif ? interpolate(frame, [0, duree * fps], [0, 1], borne) : 1 }}>{children}</AbsoluteFill>;
};
