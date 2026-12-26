// Moteur commun des Shorts : des extraits de la voix mis bout à bout, chacun avec ses plans.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Grain, Vignettage } from "../../charte/Ambiance";
import { creerParole, Musique, type Piste } from "../../charte/Musique";
import { normaliser } from "../../charte/reperes";
import { borne, couleurs } from "../../charte/theme";
import { motsAlignes } from "./motsAlignes";
import { BandeauFinV, decouperBlocs, EnteteV, EtiquetteV, type MotV, NomV, SousTitresV } from "./vertical";

const VOIX = "liberation-paris/voix/voix.wav";
const DEBUT = 0.3; // silence au début du Short
const FIN = 0.7; // silence après la dernière phrase
const FONDU = 0.3;
const BANDEAU = 3.2; // durée du bandeau final

/** Un plan : il commence sur une phrase de l'extrait et dure jusqu'au plan suivant. */
export type PlanS = {
  phrase: string;
  /** `rel("phrase")` : temps de cette phrase, en secondes depuis le début du plan. */
  rendu: (duree: number, rel: (phrase: string) => number) => React.ReactNode;
  /** Pas de sous-titres pendant ce plan (le texte est déjà à l'image). */
  muet?: boolean;
  decalage?: number;
};
export type IncrustationS = { phrase: string; duree: number; texte: string; sousTexte?: string; nom?: boolean; decalage?: number };
export type ExtraitS = {
  /** Premiers mots et derniers mots de l'extrait, tels qu'écrits dans le script. */
  de: string;
  a: string;
  plans: PlanS[];
  incrustations?: IncrustationS[];
  /** Archive sonore (De Gaulle) : sous-titres en italique. */
  archive?: boolean;
};
export type DefinitionShort = {
  titre: string[];
  extraits: ExtraitS[];
  /** Musique, en temps du Short. `debuts` : temps de début de chaque extrait. */
  musique: (debuts: number[], duree: number, temps: (phrase: string) => number) => Piste[];
};

// ---------------------------------------------------------------------------
// Recherche dans le texte aligné.
// ---------------------------------------------------------------------------
const flux: { m: string; i: number }[] = [];
motsAlignes.forEach((m, i) => normaliser(m.mot).forEach((x) => flux.push({ m: x, i })));

/** Indice (dans le flux) de la première occurrence de `phrase` à partir de `depuis`. */
const chercher = (phrase: string, depuis = 0) => {
  const cible = normaliser(phrase);
  for (let k = depuis; k <= flux.length - cible.length; k++) {
    if (cible.every((c, j) => flux[k + j].m === c)) return k;
  }
  throw new Error(`Phrase introuvable dans la voix : « ${phrase} »`);
};
const premierMot = (phrase: string, depuis = 0) => flux[chercher(phrase, depuis)].i;
const dernierMot = (phrase: string, depuis = 0) => flux[chercher(phrase, depuis) + normaliser(phrase).length - 1].i;
const indiceFlux = (mot: number) => flux.findIndex((x) => x.i === mot);

// ---------------------------------------------------------------------------
// Construction du Short.
// ---------------------------------------------------------------------------
type Morceau = { de: number; a: number; debut: number; i0: number; i1: number; extrait: ExtraitS };

export const construireShort = (def: DefinitionShort) => {
  const morceaux: Morceau[] = [];
  let t = DEBUT;
  for (const e of def.extraits) {
    const i0 = premierMot(e.de);
    const i1 = dernierMot(e.a, indiceFlux(i0));
    const prec = motsAlignes[i0 - 1];
    const suiv = motsAlignes[i1 + 1];
    const de = Math.max(motsAlignes[i0].debut - 0.15, prec ? prec.fin + 0.03 : 0);
    const a = Math.min(motsAlignes[i1].fin + 0.3, suiv ? suiv.debut - 0.04 : Infinity);
    morceaux.push({ de, a, debut: t, i0, i1, extrait: e });
    t += a - de + 0.08;
  }
  const finVoix = t;
  const duree = finVoix + FIN;
  const versShort = (m: Morceau, tv: number) => m.debut + (tv - m.de);

  const plans: { nom: string; debut: number; muet?: boolean; rendu: PlanS["rendu"]; rel: (phrase: string) => number }[] = [];
  const incrustations: { debut: number; duree: number; rendu: () => React.ReactNode; nom: string }[] = [];
  const mots: MotV[] = [];
  morceaux.forEach((m) => {
    const depuis = indiceFlux(m.i0);
    m.extrait.plans.forEach((p, k) => {
      const i = premierMot(p.phrase, depuis);
      const debut = k === 0 ? m.debut : versShort(m, motsAlignes[i].debut) + (p.decalage ?? 0);
      const rel = (ph: string) => versShort(m, motsAlignes[premierMot(ph, indiceFlux(i))].debut) - debut;
      plans.push({ nom: p.phrase, debut, muet: p.muet, rendu: p.rendu, rel });
    });
    (m.extrait.incrustations ?? []).forEach((x) => {
      const i = premierMot(x.phrase, depuis);
      const debut = versShort(m, motsAlignes[i].debut) + (x.decalage ?? -0.1);
      incrustations.push({
        nom: x.texte,
        debut,
        duree: x.duree,
        rendu: () => (x.nom ? <NomTemporaire duree={x.duree} nom={x.texte} role={x.sousTexte ?? ""} /> : <EtiquetteV texte={x.texte} sousTexte={x.sousTexte} duree={x.duree} />),
      });
    });
    for (let i = m.i0; i <= m.i1; i++) {
      const w = motsAlignes[i];
      mots.push({ ...w, debut: versShort(m, w.debut), fin: versShort(m, w.fin), archive: m.extrait.archive, coupure: i === m.i0 });
    }
  });

  const plansMuets = plans.map((p, i) => ({ p, fin: plans[i + 1]?.debut ?? duree })).filter((x) => x.p.muet);
  const cache = (tt: number) => plansMuets.some((x) => tt >= x.p.debut && tt < x.fin);
  const blocs = decouperBlocs(mots, cache);
  const parole = creerParole(mots);
  /** Temps (dans le Short) d'une phrase de l'un des extraits. */
  const temps = (phrase: string) => {
    for (const m of morceaux) {
      try {
        const i = premierMot(phrase, indiceFlux(m.i0));
        if (i <= m.i1) return versShort(m, motsAlignes[i].debut);
      } catch {
        // pas dans cet extrait
      }
    }
    throw new Error(`Phrase absente des extraits : « ${phrase} »`);
  };
  const pistes = def.musique(
    morceaux.map((m) => m.debut),
    duree,
    temps,
  );

  const Composant: React.FC = () => {
    const { fps } = useVideoConfig();
    const f = (s: number) => Math.round(s * fps);
    return (
      <AbsoluteFill style={{ background: couleurs.cendre }}>
        {plans.map((p, i) => {
          const fin = (plans[i + 1]?.debut ?? duree) + FONDU;
          const d = fin - p.debut;
          return (
            <Sequence key={i} name={p.nom} from={f(p.debut)} durationInFrames={Math.max(1, f(d))}>
              <Fondu actif={i > 0}>{p.rendu(d, p.rel)}</Fondu>
            </Sequence>
          );
        })}
        <Vignettage force={0.35} />
        <EnteteV lignes={def.titre} />
        {incrustations.map((x, i) => (
          <Sequence key={`i${i}`} name={x.nom} from={f(x.debut)} durationInFrames={f(x.duree)}>
            {x.rendu()}
          </Sequence>
        ))}
        <SousTitresV blocs={blocs} />
        <Sequence name="Bandeau final" from={f(duree - BANDEAU)} durationInFrames={f(BANDEAU)}>
          <BandeauFinV duree={BANDEAU} />
        </Sequence>
        <Grain />
        <Musique pistes={pistes} parole={parole} />
        {morceaux.map((m, i) => (
          <Sequence key={`v${i}`} name={`Voix ${i + 1}`} from={f(m.debut)} durationInFrames={f(m.a - m.de)}>
            <Audio src={staticFile(VOIX)} trimBefore={f(m.de)} volume={(fr) => interpolate(fr, [0, 1], [0, 1], borne)} />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  };
  return { Composant, duree, debuts: morceaux.map((m) => m.debut) };
};

const NomTemporaire: React.FC<{ duree: number; nom: string; role: string }> = ({ duree, nom, role }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [(duree - 0.4) * fps, duree * fps], [1, 0], borne) }}>
      <NomV nom={nom} role={role} haut={440} />
    </AbsoluteFill>
  );
};

const Fondu: React.FC<{ actif: boolean; children: React.ReactNode }> = ({ actif, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return <AbsoluteFill style={{ opacity: actif ? interpolate(frame, [0, FONDU * fps], [0, 1], borne) : 1 }}>{children}</AbsoluteFill>;
};
