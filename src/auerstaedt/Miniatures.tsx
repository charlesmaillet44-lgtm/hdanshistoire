import React from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile } from "remotion";
import { chargerPolices, couleurs } from "../charte/theme";

const attente = delayRender("polices");
chargerPolices().then(() => continueRender(attente));

const contour = "0 0 3px #000, 0 4px 0 #000, 0 0 18px rgba(0,0,0,0.9), 0 6px 24px rgba(0,0,0,0.8)";

const Fond: React.FC<{ src: string }> = ({ src }) => (
  <Img
    src={staticFile(`auerstaedt/miniatures/${src}.jpg`)}
    style={{ position: "absolute", width: 1280, height: 720, objectFit: "cover", filter: "saturate(1.2) contrast(1.1)" }}
  />
);

const Grand: React.FC<{ children: React.ReactNode; taille: number; style?: React.CSSProperties }> = ({ children, taille, style }) => (
  <div style={{ fontFamily: "serif", fontWeight: 600, fontSize: taille, lineHeight: 0.95, color: couleurs.or, textShadow: contour, letterSpacing: 2, ...style }}>
    {children}
  </div>
);

const Bandeau: React.FC<{ children: React.ReactNode; taille: number }> = ({ children, taille }) => (
  <div style={{ display: "inline-block", padding: "6px 20px", backgroundColor: couleurs.rougeFrance, fontFamily: "serif", fontWeight: 600, fontSize: taille, color: "#fff", letterSpacing: 3, boxShadow: "0 6px 18px rgba(0,0,0,0.7)" }}>
    {children}
  </div>
);

/** M1 : Davout seul face à l'armée. Titre : « Le maréchal qui a humilié la Prusse… » */
export const MiniatureM1: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Fond src="M1" />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(20,14,10,0.75) 0%, rgba(20,14,10,0.45) 35%, rgba(0,0,0,0) 55%)" }} />
    <div style={{ position: "absolute", left: 44, top: 70 }}>
      <Grand taille={190}>26 000</Grand>
      <div style={{ marginTop: 14 }}><Bandeau taille={64}>CONTRE 60 000</Bandeau></div>
    </div>
  </AbsoluteFill>
);

/** M2 : Napoléon / Davout. Titre : « La bataille que Napoléon a refusé de croire… » */
export const MiniatureM2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Fond src="M2" />
    <AbsoluteFill style={{ background: "linear-gradient(0deg, rgba(15,10,8,0.92) 0%, rgba(15,10,8,0.6) 22%, rgba(0,0,0,0) 42%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Bandeau taille={46}>« VOTRE MARÉCHAL…</Bandeau>
      <Grand taille={128} style={{ marginTop: 8 }}>VOIT DOUBLE ! »</Grand>
    </div>
  </AbsoluteFill>
);

/** M3 : le carré dans la marée de cavaliers. Titre : « Il a vaincu 60 000 hommes avec un seul corps… » */
export const MiniatureM3: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Fond src="M3" />
    <AbsoluteFill style={{ background: "linear-gradient(160deg, rgba(20,14,10,0.8) 0%, rgba(20,14,10,0.45) 30%, rgba(0,0,0,0) 50%)" }} />
    <div style={{ position: "absolute", left: 44, top: 40 }}>
      <Grand taille={170}>1 CONTRE 2</Grand>
      <div style={{ marginTop: 14 }}><Bandeau taille={56}>SANS RENFORTS</Bandeau></div>
    </div>
  </AbsoluteFill>
);

/** M3b : M3 avec le buste de Davout sous le bandeau (essai). */
export const MiniatureM3b: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: couleurs.cendre, overflow: "hidden" }}>
    <Fond src="M3" />
    <AbsoluteFill style={{ background: "linear-gradient(160deg, rgba(20,14,10,0.8) 0%, rgba(20,14,10,0.45) 30%, rgba(0,0,0,0) 50%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 420px 380px at 250px 560px, rgba(20,14,10,0.55) 0%, rgba(0,0,0,0) 70%)" }} />
    <Img
      src={staticFile("auerstaedt/bustes/davout-calme.png")}
      style={{ position: "absolute", left: 50, bottom: -6, height: 430, filter: "drop-shadow(0 0 18px rgba(0,0,0,0.85)) saturate(1.1)" }}
    />
    <div style={{ position: "absolute", left: 44, top: 40 }}>
      <Grand taille={170}>1 CONTRE 2</Grand>
      <div style={{ marginTop: 14 }}><Bandeau taille={56}>SANS RENFORTS</Bandeau></div>
    </div>
  </AbsoluteFill>
);
