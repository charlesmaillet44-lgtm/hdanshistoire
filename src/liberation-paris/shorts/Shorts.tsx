// Les Shorts de la Libération de Paris (1080 × 1920), montés sur des extraits de la voix.
import { gain, type Piste } from "../../charte/Musique";
import { PlanBillets } from "../Billets";
import { CarteAnimee, type ElementCarte, ROUGE } from "../composants";
import { SceneMessage } from "../scenes";
import { construireShort, type DefinitionShort } from "./moteur";
import { CitationV, ClipV, CompteurV, ImageV, ListeNomsV, PhotoAgenceV, PortraitV, Recadre } from "./vertical";

const D = "liberation-paris";
const S = `${D}/scenes`;
const C = `${D}/clips`;
const P = `${D}/personnages`;
const K = `${D}/cartes`;
const M = `${D}/musique`;
const BLEU_NUIT = "#23396B";

const niveaux = (lufs: number) => ({ sousVoix: gain(lufs, -31), seule: gain(lufs, -18) });
const legere = (lufs: number) => ({ sousVoix: gain(lufs, -37), seule: gain(lufs, -29) });
const NEW_ORDER = { src: `${M}/aaron-kenny-the-new-order.wav`, ...niveaux(-11.2) };
const BATAILLE_1066 = { src: `${M}/patrick-patrikios-the-battle-of-1066.wav`, ...niveaux(-15.7) };
const FINAL_BOSS = { src: `${M}/myuu-final-boss.wav`, ...niveaux(-11.7) };
const AWAKENING = { src: `${M}/patrick-patrikios-the-awakening.wav`, ...niveaux(-11.2) };
const MARSEILLAISE = { src: `${M}/la-marseillaise.wav`, ...legere(-16.5) };
const CLOCHES = { src: `${D}/bruitages/cloches.wav`, sousVoix: gain(-17.2, -27), seule: gain(-17.2, -19) };

/** Message manuscrit de Leclerc sur le papier (D4), mot à mot. */
const message = (d: number, rel: (p: string) => number) => {
  const arrivons = rel("arrivons");
  return (
    <Recadre duree={d} echelle={1.62} de={{ x: 0.51, y: 0.45 }} a={{ x: 0.51, y: 0.42 }} fond={`${S}/D4-papier.jpg`}>
      <SceneMessage
        duree={d}
        de={{ zoom: 1.0, x: 0.5, y: 0.45 }}
        a={{ zoom: 1.06, x: 0.5, y: 0.42 }}
        mots={[
          { texte: "Tenez", debut: rel("Tenez"), ligne: 0 },
          { texte: "bon.", debut: rel("bon"), ligne: 0 },
          { texte: "Nous", debut: rel("Nous arrivons"), ligne: 1 },
          { texte: "arrivons.", debut: arrivons, ligne: 1 },
          { texte: "Leclerc", debut: arrivons + 0.6, ligne: 2 },
        ]}
      />
    </Recadre>
  );
};

// ============================================================================
// Short 1 : « Ils parlaient espagnol »
// ============================================================================
const espagnol: DefinitionShort = {
  titre: ["ILS PARLAIENT", "ESPAGNOL"],
  extraits: [
    {
      de: "Les premiers soldats entrés",
      a: "Et ils parlent espagnol",
      plans: [{ phrase: "Les premiers soldats", rendu: (d) => <ImageV src={`${S}/D24-half-track-guadalajara.jpg`} duree={d} de={{ x: 0.35, zoom: 1.04 }} a={{ x: 0.62, zoom: 1.12 }} /> }],
      incrustations: [{ phrase: "Les premiers soldats", duree: 3.6, texte: "PARIS, 24 AOÛT 1944", decalage: 0.2 }],
    },
    {
      de: "Dronne commande la neuvième",
      a: "les vaincus de la guerre civile",
      plans: [
        {
          phrase: "Dronne commande",
          rendu: (d) => (
            <PortraitV duree={d} src={`${P}/P2-dronne-expressions.jpg`} zone={[0.196, 0.03, 0.486, 0.48]} fond={`${S}/D25-dronne-espagnols.jpg`} nom="RAYMOND DRONNE" role="Capitaine, 9e compagnie" />
          ),
        },
        { phrase: "Tout le monde l'appelle", rendu: (d) => <ImageV src={`${S}/D25-dronne-espagnols.jpg`} duree={d} de={{ x: 0.4, zoom: 1.04 }} a={{ x: 0.6, zoom: 1.1 }} /> },
        {
          phrase: "Car sur ses quelque",
          rendu: (d, rel) => <CompteurV duree={d} src={`${P}/P11-nueve-visages.jpg`} de={{ x: 0.4 }} a={{ x: 0.6, zoom: 1.06 }} valeur={146} legende="ESPAGNOLS SUR 160" a_s={rel("146") - 0.2} />,
        },
        { phrase: "Ce sont des républicains", rendu: (d) => <ImageV src={`${S}/D22-retirada.jpg`} duree={d} de={{ x: 0.45, zoom: 1.1 }} a={{ x: 0.4, zoom: 1.18 }} filtre="saturate(0.8)" /> },
      ],
      incrustations: [{ phrase: "la Nueve", duree: 3.4, texte: "« LA NUEVE » : LA NEUVIÈME" }],
    },
    {
      de: "La petite colonne s'élance",
      a: "les libérateurs sont là",
      plans: [
        { phrase: "La petite colonne", rendu: (d) => <ClipV src={`${C}/V4bis-colonne-nuit.mp4`} duree={d} x={0.45} xA={0.55} /> },
        {
          phrase: "Vers 21 h 20",
          decalage: -0.3,
          rendu: (d, rel) => {
            const debouche = rel("débouche") + 0.3;
            const elements: ElementCarte[] = [
              { type: "fleche", points: [[1050, 1085], [1090, 965], [1080, 860], [1140, 760], [1170, 690], [1110, 610], [1068, 565]], couleur: BLEU_NUIT, debut: 0.1, duree: Math.max(1.5, debouche), epaisseur: 16 },
              { type: "point", x: 1060, y: 552, debut: debouche, rayon: 16 },
              { type: "nom", x: 1080, y: 500, texte: "HÔTEL DE VILLE", debut: debouche + 0.1, taille: 44 },
              { type: "nom", x: 1080, y: 420, texte: "21 H 20", debut: debouche + 0.4, taille: 80, couleur: ROUGE },
            ];
            return (
              <Recadre duree={d} de={{ x: 0.565 }} a={{ x: 0.565 }}>
                <CarteAnimee src={`${K}/C3bis-carte-paris.jpg`} duree={d} de={{ zoom: 1.0 }} a={{ zoom: 1.0 }} elements={elements} />
              </Recadre>
            );
          },
        },
        { phrase: "Des coups de feu", rendu: (d) => <ImageV src={`${S}/D28-hotel-de-ville.jpg`} duree={d} de={{ x: 0.45, zoom: 1.05 }} a={{ x: 0.55, zoom: 1.12 }} /> },
        { phrase: "Et soudain", rendu: (d) => <ImageV src={`${S}/D29-cloches.jpg`} duree={d} de={{ x: 0.45, zoom: 1.04 }} a={{ x: 0.4, zoom: 1.14 }} /> },
        { phrase: "Puis une autre cloche", rendu: (d) => <ClipV src={`${C}/V5-cloches.mp4`} duree={d} zoom={1.06} /> },
        { phrase: "Alors tout Paris comprend", rendu: (d) => <ImageV src={`${S}/D27bis-colonne-paris-nuit.jpg`} duree={d} de={{ x: 0.45, zoom: 1.06 }} a={{ x: 0.6, zoom: 1.14 }} /> },
      ],
    },
  ],
  musique: ([, , colonne], duree, temps) => {
    const soudain = temps("Et soudain");
    return [
      { nom: "1066 (la Nueve)", ...BATAILLE_1066, debut: 0, fin: colonne + 1.5, depuis: 25, fonduEntree: 0.8, fonduSortie: 2 },
      { nom: "Final Boss (la colonne)", ...FINAL_BOSS, debut: colonne - 0.5, fin: soudain + 1.2, depuis: 60, fonduEntree: 1, fonduSortie: 1.5 },
      { nom: "Cloches", ...CLOCHES, debut: soudain - 0.2, fin: duree, depuis: 1, fonduEntree: 0.4, fonduSortie: 1.5 },
    ].map((p) => ({ ...p, debut: Math.max(0, p.debut) })) satisfies Piste[];
  },
};

// ============================================================================
// Short 2 : « Le message tombé du ciel »
// ============================================================================
const messageDuCiel: DefinitionShort = {
  titre: ["LE MESSAGE", "TOMBÉ DU CIEL"],
  extraits: [
    {
      de: "Le 24 août 1944",
      a: "leurs propres alliés",
      plans: [
        { phrase: "Le 24 août 1944", rendu: (d) => <ClipV src={`${C}/V1-piper.mp4`} duree={d} x={0.5} xA={0.56} /> },
        { phrase: "C'est un Piper", rendu: (d) => <ImageV src={`${S}/D1-piper-paris.jpg`} duree={d} de={{ x: 0.4, zoom: 1.08 }} a={{ x: 0.55, zoom: 1.16 }} /> },
        { phrase: "Aux commandes", rendu: (d) => <ImageV src={`${S}/D2-message-lache.jpg`} duree={d} de={{ x: 0.45, zoom: 1.04 }} a={{ x: 0.62, zoom: 1.14 }} /> },
        { phrase: "qui tombe", decalage: -0.2, rendu: (d) => <ClipV src={`${C}/V2bis-message.mp4`} duree={d} x={0.5} /> },
        { phrase: "déplient le papier", decalage: -0.2, muet: true, rendu: message },
        { phrase: "Ce que ces hommes ignorent", rendu: (d) => <ImageV src={`${S}/D14-confrontation-qg.jpg`} duree={d} de={{ x: 0.45, zoom: 1.06 }} a={{ x: 0.32, zoom: 1.16 }} /> },
        { phrase: "Et que pour tenir", rendu: (d) => <ImageV src={`${S}/D16-2edb-en-route.jpg`} duree={d} de={{ x: 0.4, zoom: 1.04 }} a={{ x: 0.55, zoom: 1.12 }} /> },
      ],
      incrustations: [
        { phrase: "vers cinq heures", duree: 3.6, texte: "PARIS, 24 AOÛT 1944, 17 H", decalage: -0.3 },
        { phrase: "le capitaine Callet", duree: 2.4, texte: "CAPITAINE CALLET", sousTexte: "Pilote", nom: true },
        { phrase: "le lieutenant Mantoux", duree: 2.6, texte: "LIEUTENANT MANTOUX", sousTexte: "Observateur", nom: true },
        { phrase: "Dans la cour", duree: 3.4, texte: "PRÉFECTURE DE POLICE" },
      ],
    },
  ],
  musique: (_, duree) => [{ nom: "The New Order", ...NEW_ORDER, debut: 0, fin: duree, fonduEntree: 0.6, fonduSortie: 1.5 }],
};

// ============================================================================
// Short 3 : « La France contre ses alliés » (Roosevelt, Churchill, Eisenhower)
// ============================================================================
const contreSesAllies: DefinitionShort = {
  titre: ["LA FRANCE", "CONTRE SES ALLIÉS"],
  extraits: [
    {
      de: "En 1944, à Washington",
      a: "de la fausse monnaie",
      plans: [
        {
          phrase: "En 1944",
          rendu: (d) => (
            <PortraitV duree={d} src={`${P}/P9-roosevelt.jpg`} zone={[0.092, 0.08, 0.452, 0.93]} fond={`${S}/D14-confrontation-qg.jpg`} nom="FRANKLIN D. ROOSEVELT" role="Président des États-Unis" />
          ),
        },
        {
          phrase: "Les Alliés ont même préparé",
          rendu: (d) => (
            <Recadre duree={d} de={{ x: 0.5 }} a={{ x: 0.6 }}>
              <PlanBillets duree={d} />
            </Recadre>
          ),
        },
      ],
    },
    {
      de: "Le 4 juin 1944",
      a: "je choisirai toujours Roosevelt",
      plans: [
        { phrase: "Le 4 juin", rendu: (d) => <ImageV src={`${S}/D6-wagon-dispute.jpg`} duree={d} de={{ x: 0.45, zoom: 1.04 }} a={{ x: 0.6, zoom: 1.14 }} /> },
        {
          phrase: "pourtant le plus fidèle",
          rendu: (d) => (
            <PortraitV duree={d} src={`${P}/P10-churchill.jpg`} zone={[0.058, 0.05, 0.478, 0.95]} fond={`${S}/D6-wagon-dispute.jpg`} nom="WINSTON CHURCHILL" role="Premier ministre britannique" />
          ),
        },
        {
          phrase: "Selon de Gaulle",
          muet: true,
          rendu: (d, rel) => (
            <CitationV
              duree={d}
              fond={`${S}/D6-wagon-dispute.jpg`}
              auteur="CHURCHILL À DE GAULLE, 4 JUIN 1944"
              morceaux={[
                { texte: "Chaque fois qu'il nous faudra choisir entre l'Europe et le grand large,", debut: rel("Chaque fois qu'il nous") },
                { texte: "nous serons toujours pour le grand large.", debut: rel("nous serons toujours") },
                { texte: "Chaque fois qu'il me faudra choisir entre vous et Roosevelt,", debut: rel("Chaque fois qu'il me") },
                { texte: "je choisirai toujours Roosevelt.", debut: rel("je choisirai") },
              ]}
            />
          ),
        },
      ],
      incrustations: [{ phrase: "Le 4 juin", duree: 3.2, texte: "4 JUIN 1944", sousTexte: "Deux jours avant le Débarquement", decalage: 0.2 }],
    },
    {
      de: "La France est donc seule",
      a: "gouvernera la France",
      plans: [
        {
          phrase: "La France est donc seule",
          rendu: (d) => (
            <PortraitV duree={d} src={`${P}/P6-degaulle-expressions.jpg`} zone={[0.038, 0.05, 0.328, 0.94]} fond={`${S}/D32-discours.jpg`} nom="CHARLES DE GAULLE" role="Chef de la France libre" />
          ),
        },
        { phrase: "Celui qui libérera Paris", rendu: (d) => <ImageV src={`${S}/D1-piper-paris.jpg`} duree={d} de={{ x: 0.58, zoom: 1.2 }} a={{ x: 0.5, zoom: 1.06 }} /> },
      ],
    },
    {
      de: "Mais pour les Alliés",
      a: "Eisenhower veut contourner la capitale",
      plans: [
        {
          phrase: "Mais pour les Alliés",
          rendu: (d) => (
            <PortraitV duree={d} src={`${P}/P8-eisenhower-expressions.jpg`} zone={[0.068, 0.05, 0.488, 0.96]} fond={`${S}/D14-confrontation-qg.jpg`} nom="GÉNÉRAL EISENHOWER" role="Commandant en chef allié" />
          ),
        },
      ],
    },
    {
      de: "Le 21 août",
      a: "de Gaulle vient le voir",
      plans: [{ phrase: "Le 21 août", rendu: (d) => <ImageV src={`${S}/D14-confrontation-qg.jpg`} duree={d} de={{ x: 0.5, zoom: 1.04 }} a={{ x: 0.6, zoom: 1.1 }} /> }],
      incrustations: [{ phrase: "Le 21 août", duree: 2.6, texte: "21 AOÛT 1944", decalage: 0.1 }],
    },
    {
      de: "Puis il le prévient",
      a: "sans leur accord",
      plans: [{ phrase: "Puis il le prévient", rendu: (d) => <ImageV src={`${S}/D14-confrontation-qg.jpg`} duree={d} de={{ x: 0.35, zoom: 1.3 }} a={{ x: 0.3, zoom: 1.4 }} /> }],
    },
    {
      de: "Eisenhower refuse encore",
      a: "Eisenhower refuse encore",
      plans: [
        {
          phrase: "Eisenhower refuse encore",
          rendu: (d) => <PortraitV duree={d} src={`${P}/P8-eisenhower-expressions.jpg`} zone={[0.5, 0.05, 0.92, 0.96]} fond={`${S}/D14-confrontation-qg.jpg`} />,
        },
      ],
    },
    {
      de: "Leclerc ne doit pas bouger",
      a: "il bouge quand même",
      plans: [
        {
          phrase: "Leclerc ne doit pas bouger",
          rendu: (d) => (
            <PortraitV duree={d} src={`${P}/P4bis-leclerc-expressions.jpg`} zone={[0.355, 0.1, 0.645, 0.92]} fond={`${S}/D16-2edb-en-route.jpg`} nom="GÉNÉRAL LECLERC" role="2e division blindée" />
          ),
        },
      ],
    },
    {
      de: "C'est une désobéissance",
      a: "pure et simple",
      plans: [{ phrase: "C'est une désobéissance", rendu: (d) => <ImageV src={`${S}/D15-guillebon.jpg`} duree={d} de={{ x: 0.4, zoom: 1.04 }} a={{ x: 0.3, zoom: 1.12 }} /> }],
    },
    {
      de: "Le 22 août, Eisenhower cède",
      a: "Eisenhower cède",
      plans: [{ phrase: "Le 22 août", rendu: (d) => <ImageV src={`${S}/D16-2edb-en-route.jpg`} duree={d} de={{ x: 0.45, zoom: 1.06 }} a={{ x: 0.55, zoom: 1.14 }} /> }],
      incrustations: [{ phrase: "Le 22 août", duree: 2.8, texte: "22 AOÛT 1944", decalage: 0.1 }],
    },
  ],
  musique: (debuts, duree) => {
    const eisenhower = debuts[3];
    return [
      { nom: "The New Order", ...NEW_ORDER, debut: 0, fin: eisenhower + 1.5, fonduEntree: 0.6, fonduSortie: 2 },
      { nom: "Final Boss", ...FINAL_BOSS, debut: eisenhower - 0.5, fin: duree, fonduEntree: 1.5, fonduSortie: 1.5 },
    ];
  },
};

// ============================================================================
// Short 4 : « Mort aux cons »
// ============================================================================
const mortAuxCons: DefinitionShort = {
  titre: ["« MORT", "AUX CONS »"],
  extraits: [
    {
      de: "La jeep de Dronne porte",
      a: "Mort aux cons",
      plans: [{ phrase: "La jeep de Dronne", rendu: (d) => <ImageV src={`${S}/D26bis-jeep-mort-aux-cons.jpg`} duree={d} de={{ x: 0.5, y: 0.5, zoom: 1.0 }} a={{ x: 0.47, y: 0.45, zoom: 1.12 }} /> }],
    },
    {
      de: "Dronne commande la neuvième",
      a: "146 sont espagnols",
      plans: [
        {
          phrase: "Dronne commande",
          rendu: (d) => (
            <PortraitV duree={d} src={`${P}/P2-dronne-expressions.jpg`} zone={[0.196, 0.03, 0.486, 0.48]} fond={`${S}/D25-dronne-espagnols.jpg`} nom="RAYMOND DRONNE" role="Capitaine, 9e compagnie" />
          ),
        },
        { phrase: "Tout le monde l'appelle", rendu: (d) => <ImageV src={`${S}/D25-dronne-espagnols.jpg`} duree={d} de={{ x: 0.4, zoom: 1.04 }} a={{ x: 0.6, zoom: 1.1 }} /> },
        {
          phrase: "Car sur ses quelque",
          rendu: (d, rel) => <CompteurV duree={d} src={`${P}/P11-nueve-visages.jpg`} de={{ x: 0.4 }} a={{ x: 0.6, zoom: 1.06 }} valeur={146} legende="ESPAGNOLS SUR 160" a_s={rel("146") - 0.2} />,
        },
      ],
      incrustations: [{ phrase: "la Nueve", duree: 3.4, texte: "« LA NUEVE » : LA NEUVIÈME" }],
    },
    {
      de: "Sur leurs half-tracks",
      a: "est espagnol",
      plans: [
        {
          phrase: "Sur leurs half-tracks",
          muet: true,
          rendu: (d, rel) => (
            <>
              <ImageV src={`${S}/D24-half-track-guadalajara.jpg`} duree={d} de={{ x: 0.45, zoom: 1.04 }} a={{ x: 0.6, zoom: 1.12 }} assombrir={0.3} />
              <ListeNomsV
                noms={[
                  { texte: "GUADALAJARA", debut: rel("Guadalajara") },
                  { texte: "TERUEL", debut: rel("Teruel") },
                  { texte: "BRUNETE", debut: rel("Brunete") },
                  { texte: "EBRO", debut: rel("Ebro") },
                ]}
              />
            </>
          ),
        },
        { phrase: "L'adjoint de Dronne", rendu: (d) => <ImageV src={`${S}/D25-dronne-espagnols.jpg`} duree={d} de={{ x: 0.64, y: 0.45, zoom: 1.2 }} a={{ x: 0.66, y: 0.42, zoom: 1.3 }} /> },
      ],
      incrustations: [{ phrase: "le lieutenant Amado", duree: 3.4, texte: "LIEUTENANT AMADO GRANELL", sousTexte: "Adjoint de Dronne", nom: true }],
    },
    {
      de: "En 1936, des Français",
      a: "vont libérer Paris",
      plans: [
        { phrase: "En 1936", rendu: (d) => <ImageV src={`${S}/D21-volontaires-1936.jpg`} duree={d} de={{ x: 0.35, zoom: 1.06 }} a={{ x: 0.28, zoom: 1.14 }} filtre="saturate(0.7)" /> },
        { phrase: "En 1944, ce sont", rendu: (d) => <ImageV src={`${S}/D24-half-track-guadalajara.jpg`} duree={d} de={{ x: 0.62, zoom: 1.2 }} a={{ x: 0.5, zoom: 1.06 }} /> },
      ],
    },
  ],
  musique: (_, duree) => [{ nom: "1066", ...BATAILLE_1066, debut: 0, fin: duree, depuis: 25, fonduEntree: 0.8, fonduSortie: 1.5 }],
};

// ============================================================================
// Short 5 : « La bataille des images » (le défilé américain du 29 août)
// ============================================================================
const batailleDesImages: DefinitionShort = {
  titre: ["LA BATAILLE", "DES IMAGES"],
  extraits: [
    {
      de: "Le soir, à l'Hôtel de Ville",
      a: "les mots qui comptent",
      plans: [{ phrase: "Le soir", rendu: (d) => <ImageV src={`${S}/D32-discours.jpg`} duree={d} de={{ x: 0.5, zoom: 1.04 }} a={{ x: 0.4, zoom: 1.12 }} /> }],
      incrustations: [{ phrase: "Le soir", duree: 3.2, texte: "HÔTEL DE VILLE, 25 AOÛT 1944", decalage: 0.2 }],
    },
    {
      de: "Paris ! Paris outragé",
      a: "Mais Paris libéré",
      archive: true,
      plans: [
        { phrase: "Paris", rendu: (d) => <ImageV src={`${S}/D32-discours.jpg`} duree={d} de={{ x: 0.3, y: 0.35, zoom: 1.25 }} a={{ x: 0.28, y: 0.3, zoom: 1.4 }} /> },
        { phrase: "Mais Paris libéré", decalage: -0.1, rendu: (d) => <ClipV src={`${C}/V6-foule.mp4`} duree={d} depuis={4} dureeClip={8} /> },
      ],
      incrustations: [{ phrase: "Paris", duree: 3.4, texte: "ARCHIVE SONORE", sousTexte: "Charles de Gaulle", decalage: 0 }],
    },
    {
      de: "Pas un mot sur les Américains",
      a: "sa version de la libération de Paris",
      plans: [
        { phrase: "Pas un mot", rendu: (d) => <PortraitV duree={d} src={`${P}/P6-degaulle-expressions.jpg`} zone={[0.664, 0.05, 0.954, 0.94]} fond={`${S}/D32-discours.jpg`} /> },
        { phrase: "mais aussi à Washington", rendu: (d) => <PortraitV duree={d} src={`${P}/P9-roosevelt.jpg`} zone={[0.558, 0.08, 0.918, 0.93]} fond={`${S}/D5-billets.jpg`} /> },
        { phrase: "la France est libérée", rendu: (d) => <ImageV src={`${S}/D10-prise-prefecture.jpg`} duree={d} de={{ x: 0.5, zoom: 1.2 }} a={{ x: 0.45, zoom: 1.06 }} /> },
        { phrase: "Quelques jours plus tard", rendu: (d) => <ImageV src={`${S}/D5-billets.jpg`} duree={d} de={{ x: 0.55, zoom: 1.12 }} a={{ x: 0.5, zoom: 1.0 }} filtre="saturate(0.5) brightness(0.8)" /> },
        { phrase: "Mais la bataille des images", rendu: (d) => <ImageV src={`${S}/D33-americains-arc.jpg`} duree={d} de={{ x: 0.5, zoom: 1.04 }} a={{ x: 0.5, y: 0.4, zoom: 1.14 }} /> },
        { phrase: "Officiellement", rendu: (d) => <ImageV src={`${S}/D33-americains-arc.jpg`} duree={d} de={{ x: 0.38, y: 0.7, zoom: 1.35 }} a={{ x: 0.36, y: 0.68, zoom: 1.45 }} /> },
        {
          phrase: "Mais les photographes",
          rendu: (d, rel) => <PhotoAgenceV duree={d} src={`${S}/D33-americains-arc.jpg`} legende="« VICTORY PARADE », PARIS, AUG. 29, 1944" debutLegende={rel("défilé de la victoire")} />,
        },
        { phrase: "Chacun gardera", rendu: (d) => <ImageV src={`${S}/D30-foule.jpg`} duree={d} de={{ x: 0.6, zoom: 1.16 }} a={{ x: 0.45, zoom: 1.06 }} /> },
      ],
      incrustations: [{ phrase: "Le 29 août", duree: 3.6, texte: "29 AOÛT 1944, CHAMPS-ÉLYSÉES" }],
    },
  ],
  musique: ([, archive, apres], duree, temps) => {
    const defile = temps("Mais la bataille des images");
    return [
      { nom: "La Marseillaise", ...MARSEILLAISE, debut: 0, fin: archive - 0.2, fonduEntree: 0.8, fonduSortie: 1.2 },
      { nom: "La Marseillaise (reprise)", ...MARSEILLAISE, debut: apres, fin: defile + 1.5, depuis: 40, fonduEntree: 2, fonduSortie: 2 },
      { nom: "The Awakening", ...AWAKENING, debut: defile - 0.8, fin: duree, fonduEntree: 2.5, fonduSortie: 1.5 },
    ];
  },
};

export const SHORTS = {
  ShortEspagnol: construireShort(espagnol),
  ShortMessage: construireShort(messageDuCiel),
  ShortAllies: construireShort(contreSesAllies),
  ShortMortAuxCons: construireShort(mortAuxCons),
  ShortBatailleImages: construireShort(batailleDesImages),
};
