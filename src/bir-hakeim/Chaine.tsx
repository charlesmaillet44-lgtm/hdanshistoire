import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { chargerPolices, couleurs, polices } from "../charte/theme";

chargerPolices();

const contour = "0 0 3px #000, 0 6px 0 #000, 0 0 30px rgba(0,0,0,0.9)";

/**
 * Bannière YouTube 2560×1440. Zone visible sur tous les écrans :
 * 1546×423 au centre (x 507–2053, y 508–931).
 */
export const Banniere: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Img src={staticFile("bir-hakeim/scenes/D22-brigade-koenig.jpg")} style={{ position: "absolute", width: 2560, top: -10, filter: "blur(3px) saturate(1.05)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 900px 330px at 50% 50%, rgba(20,14,10,0.92) 0%, rgba(20,14,10,0.78) 55%, rgba(20,14,10,0.25) 100%)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(20,14,10,0.9) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(20,14,10,0.6) 100%)" }} />
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 0, width: 300, height: 10, marginBottom: 18 }}>
        <div style={{ flex: 1, backgroundColor: couleurs.bleuFrance }} />
        <div style={{ flex: 1, backgroundColor: couleurs.parchemin }} />
        <div style={{ flex: 1, backgroundColor: couleurs.rougeFrance }} />
      </div>
      <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 140, letterSpacing: 8, color: couleurs.or, textShadow: contour, lineHeight: 1 }}>
        HDANSHISTOIRE
      </div>
      <div style={{ fontFamily: polices.citation, fontStyle: "italic", fontWeight: 500, fontSize: 52, color: couleurs.parchemin, textShadow: contour, marginTop: 10 }}>
        Les héros français oubliés qui ont retourné le cours d'une bataille
      </div>
      <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 36, letterSpacing: 8, color: couleurs.or, textShadow: contour, marginTop: 18 }}>
        UNE BATAILLE · UN HÉROS · UNE PHRASE
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

/** Photo de profil 800×800 (affichée en cercle). */
export const Profil: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, justifyContent: "center", alignItems: "center", overflow: "hidden" }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #3a2a1c 0%, #1C1A17 70%)" }} />
    <div style={{ position: "absolute", width: 640, height: 640, borderRadius: "50%", border: `14px solid ${couleurs.or}`, boxShadow: "inset 0 0 40px rgba(0,0,0,0.7)" }} />
    <div style={{ position: "absolute", width: 588, height: 588, borderRadius: "50%", border: `3px solid ${couleurs.or}`, opacity: 0.7 }} />
    <div style={{ position: "relative", fontFamily: polices.titre, fontWeight: 700, fontSize: 400, color: couleurs.or, lineHeight: 1, marginTop: -40, textShadow: "0 8px 0 #000, 0 0 30px rgba(0,0,0,0.8)" }}>
      H
    </div>
    <div style={{ position: "absolute", top: 580, display: "flex", width: 210, height: 22 }}>
      <div style={{ flex: 1, backgroundColor: couleurs.bleuFrance }} />
      <div style={{ flex: 1, backgroundColor: couleurs.parchemin }} />
      <div style={{ flex: 1, backgroundColor: couleurs.rougeFrance }} />
    </div>
  </AbsoluteFill>
);

/**
 * Bannière avec les grandes figures de l'histoire de France.
 * Le fond est décalé pour que les visages tombent dans la bande visible
 * sur ordinateur (y 508–931) ; le haut est complété par un fond flou.
 */
export const BannierePersonnages: React.FC = () => {
  const echelle = 2560 / 1376;
  const haut = 508 - 140 * echelle;
  return (
    <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
      <Img src={staticFile("chaine/fond-personnages.jpg")} style={{ position: "absolute", width: 2560, height: 1440, objectFit: "cover", filter: "blur(40px) brightness(0.9)", scale: "1.1" }} />
      <Img src={staticFile("chaine/fond-personnages.jpg")} style={{ position: "absolute", width: 2560, top: haut, WebkitMaskImage: "linear-gradient(180deg, transparent 0px, black 140px)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 600px 270px at 50% 720px, rgba(20,14,10,0.85) 0%, rgba(20,14,10,0.6) 60%, rgba(20,14,10,0) 100%)" }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <div style={{ display: "flex", width: 220, height: 8, marginBottom: 22 }}>
          <div style={{ flex: 1, backgroundColor: couleurs.bleuFrance }} />
          <div style={{ flex: 1, backgroundColor: couleurs.parchemin }} />
          <div style={{ flex: 1, backgroundColor: couleurs.rougeFrance }} />
        </div>
        <div style={{ fontFamily: polices.titre, fontWeight: 700, fontSize: 92, letterSpacing: 5, color: couleurs.or, textShadow: contour, lineHeight: 1 }}>
          HDANSHISTOIRE
        </div>
        <div style={{ fontFamily: polices.citation, fontStyle: "italic", fontWeight: 500, fontSize: 40, lineHeight: 1.2, color: couleurs.parchemin, textShadow: contour, marginTop: 20, textAlign: "center" }}>
          Les héros français oubliés
          <br />
          qui ont retourné le cours d'une bataille
        </div>
        <div style={{ fontFamily: polices.etiquette, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: couleurs.or, textShadow: contour, marginTop: 22 }}>
          UNE BATAILLE · UN HÉROS · UNE PHRASE
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
