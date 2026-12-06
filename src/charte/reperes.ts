import type { Mot } from "./Textes";

/** Met un mot sous une forme comparable : minuscules, sans accents ni ponctuation. */
export const normaliser = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, " ")
    .replace(/[^a-z0-9 -]/g, " ")
    .split(/[\s-]+/)
    .filter(Boolean);

/**
 * Crée un chercheur de repères dans la transcription.
 * `repere("Le 27 mai")` renvoie le temps (s) du premier mot de cette suite,
 * cherchée APRÈS le repère précédent : on décrit le montage dans l'ordre du texte,
 * et un passage réenregistré se recale tout seul.
 */
export const creerReperes = (mots: Mot[]) => {
  const flux: { m: string; i: number }[] = [];
  mots.forEach((m, i) => normaliser(m.mot).forEach((x) => flux.push({ m: x, i })));
  let curseur = 0;

  const chercher = (phrase: string, depuis: number) => {
    const cible = normaliser(phrase);
    for (let k = depuis; k <= flux.length - cible.length; k++) {
      if (cible.every((c, j) => flux[k + j].m === c)) return k;
    }
    return -1;
  };

  const repere = (phrase: string): number => {
    const k = chercher(phrase, curseur);
    if (k < 0) {
      throw new Error(`Repère introuvable dans la voix : « ${phrase} »`);
    }
    curseur = k + 1;
    return mots[flux[k].i].debut;
  };

  /** Fin du dernier mot de la phrase (sans déplacer le curseur au-delà). */
  const fin = (phrase: string): number => {
    const cible = normaliser(phrase);
    const k = chercher(phrase, Math.max(0, curseur - 1));
    if (k < 0) throw new Error(`Repère introuvable dans la voix : « ${phrase} »`);
    return mots[flux[k + cible.length - 1].i].fin;
  };

  /** Mots d'une phrase, avec leurs temps, pour l'affichage mot à mot. */
  const extrait = (premier: string, dernier: string): Mot[] => {
    const a = chercher(premier, Math.max(0, curseur - 1));
    const b = chercher(dernier, a);
    if (a < 0 || b < 0) throw new Error(`Extrait introuvable : « ${premier} … ${dernier} »`);
    const i0 = flux[a].i;
    const i1 = flux[b + normaliser(dernier).length - 1].i;
    return mots.slice(i0, i1 + 1);
  };

  return { repere, fin, extrait };
};
