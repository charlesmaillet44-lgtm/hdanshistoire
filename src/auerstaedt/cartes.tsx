import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { borne, couleurs } from "../charte/theme";
import { Anneau, Brouillard, Carre, CarteImage, Decalage, Fleche, Lieu, prusse, type Camera, type Pt, Surligne, Tir, Unite, useT } from "./CarteImage";
import { R } from "./reperes";

/**
 * Les deux cartes de la vidéo. Tous les temps sont ceux de la voix (secondes) :
 * chaque plan de carte affiche l'état de la bataille au moment où il passe.
 */
const D = "auerstaedt";
const FILTRE = "saturate(0.85) brightness(0.97)";
const INF = 1e6;

// ============================ C2 : la région =================================
const C2 = {
  iena: [0.45, 0.83] as Pt,
  weimar: [0.15, 0.43] as Pt,
  apolda: [0.355, 0.4] as Pt,
  naumburg: [0.85, 0.2] as Pt,
  kosen: [0.758, 0.288] as Pt,
  plateau: [0.5, 0.13] as Pt,
  dornburg: [0.62, 0.53] as Pt,
};

const brumeRegion = (t: number) =>
  t < R.aube - 0.5 ? 0 : t < R.espoir - 1 ? interpolate(t, [R.aube - 0.5, R.aube + 0.5], [0, 0.5], borne) : 0.12;

const CalquesRegion: React.FC<{ z: number }> = ({ z }) => (
  <>
    {/* Le piège : Davout fait le grand détour par Kösen et le plateau, vers Apolda. */}
    <Fleche z={z} a={R.detour - 0.3} duree={2.4} epaisseur={13} points={[[0.9, 0.31], C2.kosen, [0.68, 0.28], [0.56, 0.16], [0.44, 0.2], [0.38, 0.33]]} disparait={R.aube - 0.3} />
    {/* Le gros de l'armée prussienne remonte vers le nord. */}
    <Fleche z={z} a={R.marche} duree={2.2} couleur={prusse} epaisseur={18} points={[[0.2, 0.36], [0.3, 0.26], [0.45, 0.15]]} disparait={R.espoir - 0.5} />
    <Anneau z={z} pos={[0.5, 0.15]} a={R.routeDavout} fin={R.aube} rayon={80} />
    {/* Bernadotte part vers le sud. */}
    <Fleche z={z} a={R.messagers} duree={1.4} couleur="#5A4A3A" epaisseur={6} points={[[0.53, 0.16], [0.68, 0.22], [0.82, 0.33]]} disparait={R.refuse + 0.5} />
    <Fleche z={z} a={R.sud1 - 1} duree={2.6} epaisseur={13} points={[[0.84, 0.38], [0.74, 0.44], C2.dornburg]} />

    <Lieu z={z} nom="IÉNA" pos={C2.iena} a={R.pieger} ancre="start" dx={22} dy={12} />
    <Lieu z={z} nom="WEIMAR" pos={C2.weimar} a={R.pieger + 0.2} />
    <Lieu z={z} nom="APOLDA" pos={C2.apolda} a={R.pieger + 0.4} />
    <Lieu z={z} nom="NAUMBURG" pos={C2.naumburg} a={R.pieger + 0.6} dy={-30} />
    <Lieu z={z} nom="KÖSEN" pos={C2.kosen} a={R.detour} dy={48} taille={30} />
    <Lieu z={z} nom="AUERSTAEDT" pos={C2.plateau} a={R.routeDavout} point={false} taille={32} />
    <Lieu z={z} nom="DORNBURG" pos={C2.dornburg} a={R.sud1} ancre="start" dx={22} dy={12} />

    <Unite z={z} camp="fr" nom="NAPOLÉON" de={[0.41, 0.72]} apparait={R.pieger} disparait={R.aube - 0.3} echelle={1.1} />
    <Unite
      z={z}
      camp="fr"
      nom="DAVOUT"
      apparait={R.pieger + 0.3}
      disparait={R.sud1 + 2}
      de={[0.9, 0.31]}
      trajet={[
        { t: 0, p: [0.9, 0.31] },
        { t: R.aube, p: [0.9, 0.31] },
        { t: R.aube + 3, p: [0.78, 0.29] },
        { t: R.seule, p: [0.78, 0.29] },
        { t: R.espoir, p: [0.53, 0.16] },
      ]}
    />
    <Unite z={z} camp="pr" de={[0.33, 0.73]} apparait={R.partie} disparait={R.aube - 0.3} />
    <Unite
      z={z}
      camp="pr"
      nom="ROI DE PRUSSE"
      echelle={1.35}
      apparait={R.gros}
      disparait={R.sud1 + 2}
      de={[0.2, 0.38]}
      trajet={[
        { t: 0, p: [0.2, 0.38] },
        { t: R.espoir - 1, p: [0.2, 0.38] },
        { t: R.espoir, p: [0.4, 0.17] },
      ]}
    />
    <Unite
      z={z}
      camp="fr"
      nom="BERNADOTTE"
      apparait={R.toutPres}
      de={[0.84, 0.36]}
      trajet={[
        { t: 0, p: [0.84, 0.36] },
        { t: R.sud1 - 1, p: [0.84, 0.36] },
        { t: R.sud1 + 2, p: [0.66, 0.5] },
      ]}
    />
  </>
);

export const CarteRegion: React.FC<{ debut: number; camera: Camera[] }> = ({ debut, camera }) => (
  <Decalage.Provider value={debut}>
    <RegionInterne camera={camera} />
  </Decalage.Provider>
);
const RegionInterne: React.FC<{ camera: Camera[] }> = ({ camera }) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <CarteImage src={`${D}/C2-carte-region.jpg`} filtre={FILTRE} camera={camera}>
        {(z) => <CalquesRegion z={z} />}
      </CarteImage>
      <Brouillard force={brumeRegion(t)} />
    </AbsoluteFill>
  );
};

// ============================ C1 : le plateau ================================
const C1 = {
  pont: [0.833, 0.681] as Pt,
  kosen: [0.885, 0.74] as Pt,
  hassenhausen: [0.585, 0.5] as Pt,
  eckartsberga: [0.095, 0.29] as Pt,
  spielberg: [0.6, 0.25] as Pt,
  poppel: [0.44, 0.16] as Pt,
  sonnenberg: [0.37, 0.79] as Pt,
};
const SAALE: Pt[] = [
  [0.948, 0.0], [0.929, 0.1], [0.882, 0.2], [0.872, 0.3], [0.904, 0.4], [0.905, 0.5], [0.856, 0.6], [0.84, 0.66], [0.829, 0.72], [0.789, 0.8], [0.765, 0.88], [0.752, 0.95], [0.759, 1.0],
];
const CARRES_GUDIN: Pt[] = [[0.47, 0.38], [0.455, 0.52], [0.475, 0.66]];
const CARRES_MORAND: Pt[] = [[0.5, 0.7], [0.55, 0.76], [0.46, 0.79]];

/** Brouillard du plateau : épais jusqu'à ce qu'il se lève, puis seulement de la fumée. */
const brumePlateau = (t: number) => {
  if (t < R.soudain - 1) return 0.5;
  if (t < R.refluer) return interpolate(t, [R.soudain - 1, R.soudain + 1.5], [0.5, 0.72], borne);
  return interpolate(t, [R.seLeve - 0.5, R.seLeve + 2.5], [0.72, 0.06], borne);
};

/** Ligne prussienne principale (infanterie), visible une fois le brouillard levé. */
const LIGNE_PR: { p: Pt; nom?: string }[] = [
  { p: [0.33, 0.33] },
  { p: [0.31, 0.48], nom: "BRUNSWICK" },
  { p: [0.33, 0.63] },
];

const CalquesPlateau: React.FC<{ z: number }> = ({ z }) => (
  <>
    {/* --- Le brouillard : la montée depuis le pont. --- */}
    <Surligne z={z} points={SAALE} a={R.derriere + 0.3} fin={R.devant} />
    <Fleche z={z} a={R.grimpe} duree={2} points={[[0.86, 0.72], C1.pont, [0.77, 0.62], [0.71, 0.56]]} disparait={R.tete} />
    <Fleche z={z} a={R.ouest} duree={1.8} epaisseur={9} couleur="#5A4A3A" points={[[0.5, 0.44], [0.32, 0.37], [0.15, 0.31]]} disparait={R.tete} />
    <Lieu z={z} nom="SAALE" pos={[0.905, 0.42]} a={R.derriere + 0.3} point={false} taille={30} couleur={couleurs.bleuFrance} />
    <Lieu z={z} nom="KÖSEN" pos={C1.kosen} a={R.grimpe} dy={50} />
    <Lieu z={z} nom="HASSENHAUSEN" pos={C1.hassenhausen} a={R.devant} dy={-120} />
    <Lieu z={z} nom="ECKARTSBERGA" pos={C1.eckartsberga} a={R.hauteurs} dy={-70} ancre="start" dx={-40} />

    {/* Gudin traverse Hassenhausen, puis forme ses carrés. */}
    <Unite z={z} camp="fr" nom="GUDIN" de={[0.74, 0.58]} a={[0.5, 0.52]} t0={R.tete + 0.3} t1={R.soudain + 1} apparait={R.tete} disparait={R.carres - 0.1} />
    {CARRES_GUDIN.map((p, i) => (
      <Carre key={i} z={z} pos={p} apparait={R.carres + i * 0.25} disparait={R.plateauP - 0.5} baionnettes={R.mur} taille={i === 1 ? 40 : 34} />
    ))}

    {/* La cavalerie de Blücher : elle surgit, charge, tourne autour des carrés, reflue. */}
    {[
      { y: 0.37, d: 0.3 },
      { y: 0.53, d: 0.5, nom: "BLÜCHER" },
      { y: 0.68, d: 0.7 },
    ].map((c, i) => (
      <Unite
        key={i}
        z={z}
        camp="pr"
        cavalerie
        nom={c.nom}
        apparait={i === 0 ? R.soudain + 0.3 : R.milliers + (i - 1) * 0.4}
        disparait={R.seLeve}
        de={[0.15, c.y]}
        trajet={[
          { t: 0, p: [0.15, c.y] },
          { t: R.soudain + c.d, p: [0.15, c.y] },
          { t: R.former, p: [0.27, c.y] },
          { t: R.tournent, p: [0.29, c.y] },
          { t: R.tournent + 2.5, p: [0.4, c.y + 0.07] },
          { t: R.refluer, p: [0.38, c.y + 0.05] },
          { t: R.seLeve, p: [0.18, c.y] },
        ]}
      />
    ))}
    {[0.39, 0.53, 0.66].map((y, i) => (
      <Fleche key={`c${i}`} z={z} a={R.general + 0.3 + i * 0.2} duree={2.2} couleur={prusse} points={[[0.31, y], [0.37, y], [0.42, y - 0.005]]} disparait={R.tournent - 0.5} />
    ))}
    {/* Les cavaliers contournent les carrés sans les entamer. */}
    <Fleche z={z} a={R.tournent + 0.2} duree={2.5} couleur={prusse} epaisseur={10} points={[[0.4, 0.33], [0.47, 0.3], [0.53, 0.36], [0.52, 0.45]]} disparait={R.refluer} />
    <Fleche z={z} a={R.tournent + 0.5} duree={2.5} couleur={prusse} epaisseur={10} points={[[0.39, 0.6], [0.44, 0.72], [0.52, 0.71], [0.54, 0.62]]} disparait={R.refluer} />
    <Fleche z={z} a={R.refluer + 0.3} duree={1.6} couleur={prusse} epaisseur={10} points={[[0.36, 0.52], [0.28, 0.52], [0.2, 0.52]]} disparait={R.seLeve + 1} />

    {/* --- L'armée prussienne apparaît quand le brouillard se lève. --- */}
    {LIGNE_PR.map((u, i) => (
      <Unite
        key={`pr${i}`}
        z={z}
        camp="pr"
        nom={u.nom}
        echelle={1.15}
        apparait={R.seLeve + 0.8 + i * 0.3}
        disparait={R.finAM + 2}
        de={u.p}
        trajet={[
          { t: 0, p: u.p },
          { t: R.retraite, p: u.p },
          { t: R.finAM + 1.5, p: [0.12, u.p[1] * 0.6 + 0.12] },
        ]}
      />
    ))}

    {/* --- Le plan prussien et celui de Davout. --- */}
    <Unite z={z} camp="fr" nom="GUDIN" de={[0.53, 0.5]} apparait={R.plateauP} disparait={R.toute + 1} trajet={[{ t: 0, p: [0.53, 0.5] }, { t: R.gudinSort, p: [0.53, 0.5] }, { t: R.gudinSort + 2.5, p: [0.38, 0.48] }]} />
    <Fleche z={z} a={R.deborder} duree={2} couleur={prusse} epaisseur={13} points={[[0.35, 0.3], [0.46, 0.22], [0.6, 0.3]]} disparait={R.celuiDe} />
    <Fleche z={z} a={R.deborder + 0.3} duree={2} couleur={prusse} epaisseur={13} points={[[0.35, 0.67], [0.46, 0.76], [0.6, 0.68]]} disparait={R.celuiDe} />
    <Anneau z={z} pos={[0.53, 0.5]} a={R.tenir} fin={R.boucher + 1} rayon={60} couleur={couleurs.bleuFrance} />
    <Fleche z={z} a={R.boucher} duree={2} epaisseur={11} points={[C1.pont, [0.74, 0.5], [0.67, 0.33], [0.6, 0.3]]} disparait={R.carresGudin} />
    <Fleche z={z} a={R.boucher + 0.3} duree={2} epaisseur={11} points={[C1.pont, [0.72, 0.72], [0.62, 0.72]]} disparait={R.carresGudin} />

    {/* --- Friant par le nord : le bois du Spielberg, puis Poppel. --- */}
    <Lieu z={z} nom="SPIELBERG" pos={C1.spielberg} a={R.spielberg} dy={-80} />
    <Lieu z={z} nom="POPPEL" pos={C1.poppel} a={R.poppel} dy={-34} />
    <Unite
      z={z}
      camp="fr"
      nom="FRIANT"
      apparait={R.bataillons - 0.5}
      disparait={R.finAM + 2}
      de={[0.76, 0.5]}
      trajet={[
        { t: 0, p: [0.76, 0.5] },
        { t: R.bataillons, p: [0.76, 0.5] },
        { t: R.spielberg + 1, p: [0.62, 0.3] },
        { t: R.flanc, p: [0.46, 0.21] },
        { t: R.friantTourne, p: [0.46, 0.21] },
        { t: R.friantTourne + 2.5, p: [0.33, 0.24] },
        { t: R.finAM + 1, p: [0.18, 0.24] },
      ]}
    />
    <Fleche z={z} a={R.bataillons} duree={R.flanc - R.bataillons} epaisseur={13} points={[[0.76, 0.46], [0.66, 0.3], [0.55, 0.22], [0.46, 0.18]]} disparait={R.melee} />
    <Fleche z={z} a={R.flanc} duree={1.4} epaisseur={13} points={[[0.44, 0.22], [0.38, 0.27], [0.35, 0.3]]} disparait={R.melee} />
    <Anneau z={z} pos={[0.33, 0.33]} a={R.flanc + 0.3} fin={R.melee} rayon={55} />

    {/* --- La vague du prince Guillaume au sud, Morand qui débouche du ravin. --- */}
    <Unite
      z={z}
      camp="pr"
      cavalerie
      nom="PRINCE GUILLAUME"
      echelle={1.1}
      apparait={R.sud}
      disparait={R.refluent + 2.5}
      de={[0.27, 0.74]}
      trajet={[
        { t: 0, p: [0.27, 0.74] },
        { t: R.pres10, p: [0.27, 0.74] },
        { t: R.passent + 1, p: [0.38, 0.72] },
        { t: R.charge2, p: [0.38, 0.72] },
        { t: R.brise2, p: [0.43, 0.73] },
        { t: R.refluent, p: [0.42, 0.73] },
        { t: R.refluent + 2.5, p: [0.22, 0.76] },
      ]}
    />
    <Fleche z={z} a={R.vague} duree={2} couleur={prusse} epaisseur={14} points={[[0.31, 0.72], [0.42, 0.7], [0.52, 0.66]]} disparait={R.morand + 2} />
    <Fleche z={z} a={R.passent} duree={1.6} couleur={prusse} epaisseur={14} points={[[0.52, 0.66], [0.6, 0.6], [0.62, 0.52]]} disparait={R.morand + 2} />
    <Anneau z={z} pos={[0.6, 0.6]} a={R.passent + 0.8} fin={R.morand + 1.5} rayon={55} />
    <Unite
      z={z}
      camp="fr"
      nom="MORAND"
      apparait={R.morand}
      disparait={R.finAM + 2}
      de={C1.pont}
      trajet={[
        { t: 0, p: C1.pont },
        { t: R.morand + 0.3, p: C1.pont },
        { t: R.pasLeTemps + 0.5, p: [0.53, 0.74] },
        { t: R.sonnenberg, p: [0.53, 0.74] },
        { t: R.sonnenberg + 2.5, p: [0.4, 0.75] },
        { t: R.morandDescend, p: [0.4, 0.75] },
        { t: R.morandDescend + 2.5, p: [0.28, 0.6] },
        { t: R.finAM + 1, p: [0.16, 0.45] },
      ]}
    />
    <Fleche z={z} a={R.morand + 0.4} duree={R.pasLeTemps - R.morand} epaisseur={13} points={[[0.81, 0.69], [0.72, 0.73], [0.6, 0.74], [0.55, 0.74]]} disparait={R.pleinChamp} />
    {CARRES_MORAND.map((p, i) => (
      <Carre key={`m${i}`} z={z} pos={p} apparait={R.pleinChamp + 0.4 + i * 0.25} disparait={R.sonnenberg} taille={34} />
    ))}
    <Fleche z={z} a={R.charge2 + 0.2} duree={1.6} couleur={prusse} epaisseur={12} points={[[0.33, 0.72], [0.4, 0.71], [0.45, 0.7]]} disparait={R.refluent} />
    <Lieu z={z} nom="SONNENBERG" pos={C1.sonnenberg} a={R.sonnenberg} ancre="end" dx={-26} dy={12} />
    <Fleche z={z} a={R.sonnenberg + 0.3} duree={2} epaisseur={11} points={[[0.5, 0.74], [0.44, 0.76], [0.4, 0.77]]} disparait={R.laHaut + 2} />
    <Tir z={z} de={[0.39, 0.74]} vers={[0.33, 0.62]} a={R.laHaut} fin={R.toute} />
    <Tir z={z} de={[0.39, 0.74]} vers={[0.31, 0.5]} a={R.laHaut + 0.4} fin={R.toute} />

    {/* --- Toute la ligne attaque. --- */}
    <Fleche z={z} a={R.morandDescend} duree={2} epaisseur={15} points={[[0.4, 0.74], [0.33, 0.66], [0.26, 0.58]]} disparait={INF} />
    <Fleche z={z} a={R.friantTourne} duree={2} epaisseur={15} points={[[0.46, 0.2], [0.36, 0.22], [0.27, 0.3]]} disparait={INF} />
    <Fleche z={z} a={R.gudinSort} duree={2} epaisseur={15} points={[[0.52, 0.5], [0.42, 0.49], [0.3, 0.47]]} disparait={INF} />
    <Fleche z={z} a={R.finAM + 0.8} duree={2.2} epaisseur={13} points={[[0.24, 0.42], [0.16, 0.36], [0.11, 0.31]]} disparait={INF} />
    <Fleche z={z} a={R.retraite + 0.5} duree={2.5} couleur={prusse} epaisseur={12} points={[[0.3, 0.6], [0.18, 0.62], [0.03, 0.6]]} disparait={INF} />
  </>
);

export const CartePlateau: React.FC<{ debut: number; camera: Camera[] }> = ({ debut, camera }) => (
  <Decalage.Provider value={debut}>
    <PlateauInterne camera={camera} />
  </Decalage.Provider>
);
const PlateauInterne: React.FC<{ camera: Camera[] }> = ({ camera }) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <CarteImage src={`${D}/C1-carte-plateau.jpg`} filtre={FILTRE} camera={camera}>
        {(z) => <CalquesPlateau z={z} />}
      </CarteImage>
      <Brouillard force={brumePlateau(t)} ouest={t < R.seLeve + 2 ? 0.85 : 0} />
    </AbsoluteFill>
  );
};
