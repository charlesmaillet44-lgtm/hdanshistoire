// Composants des Shorts verticaux (1080 × 1920), à partir des images 16:9 de la vidéo.
import React from "react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Compteur, type Mot } from "../../charte/Textes";
import { borne, couleurs, polices } from "../../charte/theme";

export const LARGEUR = 1080;
export const HAUTEUR = 1920;
/** « Source Sans 3 » doit être entre guillemets en CSS (le nom finit par un chiffre). */
const SANS = `"${polices.etiquette}"`;
const douce = Easing.bezier(0.45, 0, 0.55, 1);
const sortieDouce = Easing.bezier(0.16, 1, 0.3, 1);

const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

/** Cadrage vertical : centre visé (fractions de l'image) et zoom (1 = image sur toute la hauteur). */
export type CadreV = { x?: number; y?: number; zoom?: number };

const borner = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/** Position d'un calque de taille W × H centré sur (x, y), sans faire apparaître les bords. */
const placer = (W: number, H: number, x: number, y: number) => ({
  left: W > LARGEUR ? borner(LARGEUR / 2 - x * W, LARGEUR - W, 0) : (LARGEUR - W) / 2,
  top: H > HAUTEUR ? borner(HAUTEUR / 2 - y * H, HAUTEUR - H, 0) : (HAUTEUR - H) / 2,
});

const useCadre = (duree: number, de: CadreV, a: CadreV) => {
  const t = useT();
  const k = interpolate(t, [0, duree], [0, 1], { ...borne, easing: douce });
  const m = (p: number | undefined, q: number | undefined, d: number) => (p ?? d) + ((q ?? p ?? d) - (p ?? d)) * k;
  return { x: m(de.x, a.x, 0.5), y: m(de.y, a.y, 0.5), zoom: m(de.zoom, a.zoom, 1) };
};

/** Image 16:9 recadrée en vertical, avec un lent travelling d'un cadrage à l'autre. */
export const ImageV: React.FC<{
  src: string;
  duree: number;
  de?: CadreV;
  a?: CadreV;
  filtre?: string;
  assombrir?: number;
  flou?: number;
}> = ({ src, duree, de = { x: 0.45 }, a = { x: 0.55, zoom: 1.08 }, filtre, assombrir = 0, flou = 0 }) => {
  const c = useCadre(duree, de, a);
  const H = HAUTEUR * c.zoom;
  const W = (H * 16) / 9;
  const { left, top } = placer(W, H, c.x, c.y);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <Img
        src={staticFile(src)}
        style={{
          position: "absolute",
          left,
          top,
          width: W,
          height: H,
          filter: [flou ? `blur(${flou}px)` : "", filtre ?? ""].join(" ").trim() || undefined,
        }}
      />
      {assombrir ? <AbsoluteFill style={{ background: couleurs.cendre, opacity: assombrir }} /> : null}
    </AbsoluteFill>
  );
};

/** Clip Veo 16:9 recadré en vertical, ralenti si besoin pour couvrir la durée du plan. */
export const ClipV: React.FC<{ src: string; duree: number; x?: number; xA?: number; dureeClip?: number; depuis?: number; zoom?: number }> = ({
  src,
  duree,
  x = 0.5,
  xA,
  dureeClip = 7.9,
  depuis = 0,
  zoom = 1.02,
}) => {
  const { fps } = useVideoConfig();
  const c = useCadre(duree, { x, zoom }, { x: xA ?? x, zoom: zoom + 0.04 });
  const vitesse = Math.min(1, Math.max(0.6, (dureeClip - depuis) / duree));
  const H = HAUTEUR * c.zoom;
  const W = (H * 16) / 9;
  const { left, top } = placer(W, H, c.x, c.y);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      <Video
        src={staticFile(src)}
        playbackRate={vitesse}
        trimBefore={depuis ? Math.round(depuis * fps) : undefined}
        volume={0}
        style={{ position: "absolute", left, top, width: W, height: H }}
      />
    </AbsoluteFill>
  );
};

/**
 * Affiche un plan conçu pour la vidéo 16:9 (1920 × 1080) dans le cadre vertical :
 * agrandi de `echelle` et centré sur (x, y). Sert pour les cartes et le message manuscrit.
 */
export const Recadre: React.FC<{
  duree: number;
  echelle?: number;
  de?: { x?: number; y?: number };
  a?: { x?: number; y?: number };
  /** Image floutée posée derrière si le plan ne couvre pas toute la hauteur. */
  fond?: string;
  children: React.ReactNode;
}> = ({ duree, echelle = HAUTEUR / 1080, de = {}, a = {}, fond, children }) => {
  const c = useCadre(duree, de, a);
  const W = 1920 * echelle;
  const H = 1080 * echelle;
  const { left, top } = placer(W, H, c.x, c.y);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: couleurs.cendre }}>
      {fond ? <ImageV src={fond} duree={duree} de={{ zoom: 1.1 }} a={{ zoom: 1.16 }} flou={14} assombrir={0.5} /> : null}
      <div style={{ position: "absolute", left, top, width: 1920, height: 1080, scale: String(echelle), transformOrigin: "0 0", overflow: "hidden" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};

/** Portrait découpé dans une planche de personnage (1344 × 756), encadré, sur décor flouté. */
export const PortraitV: React.FC<{
  duree: number;
  src: string;
  zone: [number, number, number, number];
  fond: string;
  nom?: string;
  role?: string;
}> = ({ duree, src, zone, fond, nom, role }) => {
  const t = useT();
  const [x0, y0, x1, y1] = zone;
  const rapport = ((x1 - x0) * 1344) / ((y1 - y0) * 756);
  // Avec un nom, le cadre laisse sa place au nom sous le titre.
  let H = nom ? 635 : 785;
  let W = H * rapport;
  if (W > 900) {
    W = 900;
    H = W / rapport;
  }
  const entree = interpolate(t, [0, 0.7], [0, 1], { ...borne, easing: sortieDouce });
  const haut = 1255 - H;
  return (
    <AbsoluteFill>
      <ImageV src={fond} duree={duree} de={{ zoom: 1.1 }} a={{ zoom: 1.18 }} flou={12} assombrir={0.6} />
      <div
        style={{
          position: "absolute",
          left: (LARGEUR - W) / 2,
          top: haut,
          width: W,
          height: H,
          overflow: "hidden",
          border: `8px solid ${couleurs.parchemin}`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
          background: "#DADADA",
          opacity: entree,
          scale: String(interpolate(t, [0, duree], [0.97, 1.02], borne)),
        }}
      >
        <Img
          src={staticFile(src)}
          style={{ position: "absolute", width: W / (x1 - x0), height: H / (y1 - y0), left: (-x0 * W) / (x1 - x0), top: (-y0 * H) / (y1 - y0) }}
        />
      </div>
      {nom ? (
        <Sequence from={8} layout="none">
          <NomV nom={nom} role={role ?? ""} haut={450} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};

/** Nom et rôle d'un personnage, centrés. */
export const NomV: React.FC<{ nom: string; role: string; haut?: number }> = ({ nom, role, haut = 430 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entree = interpolate(frame, [0, 0.6 * fps], [0, 1], { ...borne, easing: sortieDouce });
  return (
    <div
      style={{
        position: "absolute",
        top: haut,
        width: "100%",
        textAlign: "center",
        opacity: entree,
        translate: `0 ${(1 - entree) * 16}px`,
        textShadow: `0 2px 18px ${couleurs.cendre}, 0 0 6px ${couleurs.cendre}`,
      }}
    >
      <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 56, color: couleurs.parchemin, letterSpacing: 2 }}>{nom}</div>
      <div style={{ height: 3, width: 240 * entree, background: couleurs.braise, margin: "10px auto" }} />
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, color: couleurs.parchemin, opacity: 0.9 }}>{role}</div>
    </div>
  );
};

/** Étiquette de lieu, de date ou de nom, sous le titre. */
export const EtiquetteV: React.FC<{ texte: string; duree: number; sousTexte?: string }> = ({ texte, duree, sousTexte }) => {
  const t = useT();
  const o = interpolate(t, [0, 0.5], [0, 1], { ...borne, easing: sortieDouce }) * interpolate(t, [duree - 0.4, duree], [1, 0], borne);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 440, opacity: o, translate: `${(1 - o) * -24}px 0`, display: "flex", gap: 18, alignItems: "stretch" }}>
      <div style={{ width: 6, background: couleurs.braise, flexShrink: 0 }} />
      <div style={{ textShadow: `0 2px 14px ${couleurs.cendre}, 0 0 5px ${couleurs.cendre}` }}>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 3, color: couleurs.parchemin, lineHeight: 1.2 }}>{texte}</div>
        {sousTexte ? (
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, color: couleurs.parchemin, opacity: 0.85, marginTop: 4 }}>{sousTexte}</div>
        ) : null}
      </div>
    </div>
  );
};

/** Citation plein écran, morceau par morceau. */
export const CitationV: React.FC<{ duree: number; fond: string; morceaux: { texte: string; debut: number }[]; auteur: string }> = ({
  duree,
  fond,
  morceaux,
  auteur,
}) => {
  const t = useT();
  return (
    <AbsoluteFill>
      <ImageV src={fond} duree={duree} de={{ zoom: 1.1 }} a={{ zoom: 1.18 }} flou={10} assombrir={0.74} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 90px", paddingTop: 140 }}>
        <div
          style={{
            fontFamily: polices.citation,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: 70,
            lineHeight: 1.3,
            color: couleurs.parchemin,
            textAlign: "center",
            textShadow: `0 2px 18px ${couleurs.cendre}`,
          }}
        >
          {morceaux.map((m, i) => (
            <span key={i} style={{ opacity: interpolate(t, [m.debut - 0.1, m.debut + 0.4], [0.15, 1], borne) }}>
              {(i === 0 ? "« " : "") + m.texte + (i === morceaux.length - 1 ? " »" : "") + " "}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 50, fontFamily: SANS, fontWeight: 600, fontSize: 32, letterSpacing: 3, color: couleurs.braise, textAlign: "center" }}>
          {auteur}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Grand compteur sur une image. `a_s` : seconde du plan où il démarre. */
export const CompteurV: React.FC<{ duree: number; src: string; de?: CadreV; a?: CadreV; valeur: number; legende: string; a_s: number }> = ({
  duree,
  src,
  de,
  a,
  valeur,
  legende,
  a_s,
}) => {
  const t = useT();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ImageV src={src} duree={duree} de={de} a={a} assombrir={interpolate(t, [a_s - 0.3, a_s + 0.3], [0, 0.5], borne)} />
      <Sequence from={Math.round(a_s * fps)} layout="none">
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 260 }}>
          <div style={{ scale: "1.5" }}>
            <Compteur valeur={valeur} legende={legende} duree={1.6} />
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

/** Noms qui s'affichent un à un, au centre (les batailles d'Espagne). */
export const ListeNomsV: React.FC<{ noms: { texte: string; debut: number }[] }> = ({ noms }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 300 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
        {noms.map((n, i) => {
          const o = interpolate(t, [n.debut, n.debut + 0.45], [0, 1], { ...borne, easing: sortieDouce });
          return (
            <div
              key={i}
              style={{
                opacity: o,
                translate: `0 ${(1 - o) * 30}px`,
                fontFamily: polices.titre,
                fontWeight: 700,
                fontSize: 92,
                letterSpacing: 6,
                color: couleurs.parchemin,
                textShadow: `0 3px 22px ${couleurs.cendre}, 0 0 6px ${couleurs.cendre}`,
              }}
            >
              {n.texte}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Photo d'agence désaturée, bord blanc, légende tapée en anglais. */
export const PhotoAgenceV: React.FC<{ duree: number; src: string; legende: string; debutLegende: number }> = ({ duree, src, legende, debutLegende }) => {
  const t = useT();
  const n = Math.round(interpolate(t, [debutLegende, debutLegende + 1.8], [0, legende.length], borne));
  const entree = interpolate(t, [0, 0.7], [0, 1], { ...borne, easing: sortieDouce });
  return (
    <AbsoluteFill style={{ background: couleurs.cendre }}>
      <ImageV src={src} duree={duree} de={{ zoom: 1.1 }} a={{ zoom: 1.16 }} flou={14} assombrir={0.65} filtre="grayscale(1)" />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 200 }}>
        <div
          style={{
            width: 980,
            padding: "22px 22px 150px",
            background: "#EFEBE1",
            boxShadow: "0 24px 70px rgba(0,0,0,0.7)",
            rotate: `${-1.5 + 0.5 * entree}deg`,
            scale: String(interpolate(t, [0, duree], [0.98, 1.04], borne)),
            opacity: entree,
            position: "relative",
          }}
        >
          <div style={{ width: 936, height: 527, overflow: "hidden" }}>
            <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.08) sepia(0.15)" }} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 30,
              right: 30,
              bottom: 26,
              fontFamily: "'Courier New', 'Liberation Mono', monospace",
              fontWeight: 700,
              fontSize: 38,
              lineHeight: 1.25,
              color: "#26221D",
            }}
          >
            {legende.slice(0, n)}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Titre du Short, en haut, sur un dégradé sombre. */
export const EnteteV: React.FC<{ lignes: string[] }> = ({ lignes }) => {
  const t = useT();
  const o = interpolate(t, [0, 0.5], [0, 1], borne);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 560, background: "linear-gradient(rgba(28,26,23,0.85) 30%, rgba(28,26,23,0))" }} />
      <div style={{ position: "absolute", top: 190, width: "100%", textAlign: "center", opacity: o }}>
        {lignes.map((l, i) => (
          <div
            key={i}
            style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 74, lineHeight: 1.12, letterSpacing: 3, color: couleurs.or, textShadow: `0 3px 18px ${couleurs.cendre}` }}
          >
            {l}
          </div>
        ))}
        <div style={{ height: 4, width: 220, background: couleurs.braise, margin: "22px auto 0" }} />
      </div>
    </AbsoluteFill>
  );
};

/** Bandeau final : renvoi vers la vidéo complète. */
export const BandeauFinV: React.FC<{ duree: number }> = ({ duree }) => {
  const t = useT();
  const o = interpolate(t, [0, 0.5], [0, 1], { ...borne, easing: sortieDouce }) * interpolate(t, [duree - 0.3, duree], [1, 0], borne);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
      <div
        style={{
          marginTop: 1150,
          opacity: o,
          scale: String(0.94 + 0.06 * o),
          padding: "16px 34px",
          background: "rgba(28,26,23,0.85)",
          border: `3px solid ${couleurs.or}`,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 38,
          letterSpacing: 3,
          color: couleurs.or,
        }}
      >
        L'HISTOIRE COMPLÈTE SUR LA CHAÎNE
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Sous-titres mot à mot, au centre bas de l'écran (hors de l'interface des Shorts).
// ---------------------------------------------------------------------------
export type MotV = Mot & { archive?: boolean; coupure?: boolean };
type Bloc = { mots: MotV[]; debut: number; fin: number };

const nettoyer = (m: string) => m.replace(/[.,;]+(\s*»)?$/, "$1").replace(/[.,;]+$/, "");

export const decouperBlocs = (mots: MotV[], cache: (t: number) => boolean): Bloc[] => {
  const blocs: Bloc[] = [];
  let courant: MotV[] = [];
  const fermer = () => {
    if (courant.length) blocs.push({ mots: courant, debut: courant[0].debut - 0.05, fin: courant[courant.length - 1].fin });
    courant = [];
  };
  mots.forEach((m, i) => {
    if (cache((m.debut + m.fin) / 2)) {
      fermer();
      return;
    }
    const prec = mots[i - 1];
    const long = courant.map((x) => x.mot).join(" ").length;
    if (
      courant.length &&
      (m.coupure ||
        long + m.mot.length + 1 > 24 ||
        /[.!?:;»]$/.test(prec.mot) ||
        (/,$/.test(prec.mot) && long >= 10) ||
        m.debut - prec.fin > 0.6 ||
        Boolean(m.archive) !== Boolean(prec.archive))
    ) {
      fermer();
    }
    courant.push(m);
  });
  fermer();
  // Chaque bloc reste affiché jusqu'au suivant (au plus 0,5 s après son dernier mot).
  blocs.forEach((b, i) => {
    const suivant = blocs[i + 1];
    b.fin = suivant ? Math.min(suivant.debut, b.fin + 0.5) : b.fin + 0.5;
  });
  return blocs;
};

export const SousTitresV: React.FC<{ blocs: Bloc[] }> = ({ blocs }) => {
  const t = useT();
  const b = blocs.find((x) => t >= x.debut && t < x.fin);
  if (!b) return null;
  const entree = interpolate(t, [b.debut, b.debut + 0.12], [0.88, 1], borne);
  const archive = b.mots[0].archive;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center" }}>
      <div
        style={{
          marginTop: 1290,
          width: 900,
          textAlign: "center",
          scale: String(entree),
          fontFamily: archive ? polices.citation : SANS,
          fontStyle: archive ? "italic" : "normal",
          fontWeight: archive ? 500 : 600,
          fontSize: archive ? 88 : 82,
          lineHeight: 1.12,
          paintOrder: "stroke fill",
          WebkitTextStroke: `12px ${couleurs.cendre}`,
          textShadow: `0 6px 24px rgba(0,0,0,0.8)`,
        }}
      >
        {b.mots.map((m, i) => {
          const actif = t >= m.debut - 0.03 && (i === b.mots.length - 1 || t < b.mots[i + 1].debut - 0.03);
          return (
            <span key={i} style={{ color: actif ? couleurs.or : couleurs.parchemin, whiteSpace: "nowrap" }}>
              {nettoyer(m.mot)}
              {i < b.mots.length - 1 ? " " : ""}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
