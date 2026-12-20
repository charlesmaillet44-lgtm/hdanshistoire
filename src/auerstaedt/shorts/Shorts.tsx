import React from "react";
import { Short, FIN_SHORT } from "./Short";
import * as s3 from "./s3";

export const SHORT3_DUREE = s3.duree + FIN_SHORT;
export const Short3: React.FC = () => (
  <Short
    segments={s3.segments}
    mots={s3.mots}
    duree={s3.duree}
    surtitre="AUERSTAEDT · 14 OCTOBRE 1806"
    accroche="Comment arrêter des milliers de cavaliers ?"
    musiqueFin={{ src: "auerstaedt/musique/3-emotional-inspiring.mp3", depuis: 2.6, lufs: -12.3 }}
  />
);

import * as s2 from "./s2";
export const SHORT2_DUREE = s2.duree + FIN_SHORT;
export const Short2: React.FC = () => (
  <Short
    segments={s2.segments}
    mots={s2.mots}
    duree={s2.duree}
    surtitre="AUERSTAEDT · 14 OCTOBRE 1806"
    accroche="Napoléon ne l'a pas cru"
    musiqueFin={{ src: "auerstaedt/musique/5-dreams-from-st-helena.mp3", depuis: 63.3, lufs: -16.5 }}
  />
);

import * as s1 from "./s1";
import * as s4 from "./s4";
import * as s5 from "./s5";
export const SHORT1_DUREE = s1.duree + FIN_SHORT;
export const SHORT4_DUREE = s4.duree + FIN_SHORT;
export const SHORT5_DUREE = s5.duree + FIN_SHORT;
export const Short1: React.FC = () => (
  <Short segments={s1.segments} mots={s1.mots} duree={s1.duree} surtitre="AUERSTAEDT · 14 OCTOBRE 1806" accroche="La phrase qui a retourné une bataille"
    musiqueFin={{ src: "auerstaedt/musique/3-emotional-inspiring.mp3", depuis: 102.0, lufs: -12.3 }} />
);
export const Short4: React.FC = () => (
  <Short segments={s4.segments} mots={s4.mots} duree={s4.duree} surtitre="AUERSTAEDT · 14 OCTOBRE 1806" accroche="Le maréchal qui n'est pas venu"
    musiqueFin={{ src: "auerstaedt/musique/5-dreams-from-st-helena.mp3", depuis: 69.5, lufs: -16.5 }} />
);
export const Short5: React.FC = () => (
  <Short segments={s5.segments} mots={s5.mots} duree={s5.duree} surtitre="LOUIS-NICOLAS DAVOUT · 1770-1823" accroche="Le seul maréchal jamais vaincu"
    musiqueFin={{ src: "auerstaedt/musique/5-dreams-from-st-helena.mp3", depuis: 81.1, lufs: -16.5 }} />
);
