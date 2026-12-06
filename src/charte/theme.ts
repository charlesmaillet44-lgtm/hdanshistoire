import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

/** Palette de la charte Hdanshistoire (charte-graphique.md, section 2). */
export const couleurs = {
  cendre: "#1C1A17",
  parchemin: "#E8DCC0",
  braise: "#C4622D",
  bleuFrance: "#2E4A6B",
  rougeFrance: "#8E2A23",
  or: "#D4A84B",
} as const;

export const polices = {
  titre: "Cinzel",
  citation: "EB Garamond",
  etiquette: "Source Sans 3",
} as const;

export const chargerPolices = () =>
  Promise.all([
    loadFont({
      family: polices.titre,
      url: staticFile("fonts/cinzel-latin-700-normal.woff2"),
      weight: "700",
    }),
    loadFont({
      family: polices.citation,
      url: staticFile("fonts/eb-garamond-latin-500-italic.woff2"),
      weight: "500",
      style: "italic",
    }),
    loadFont({
      family: polices.etiquette,
      url: staticFile("fonts/source-sans-3-latin-600-normal.woff2"),
      weight: "600",
    }),
  ]);

/** Interpolation bornée, pour ne pas répéter les options à chaque appel. */
export const borne = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
