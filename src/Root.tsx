import { Composition, Still } from "remotion";
import { BirHakeim, DUREE_TOTALE } from "./bir-hakeim/BirHakeim";
import { BirHakeimTest } from "./bir-hakeim/BirHakeimTest";
import { TreveNoel, DUREE_TOTALE as DUREE_TREVE } from "./treve-noel-1914/TreveNoel";
import { Miniature } from "./bir-hakeim/Miniature";
import { MiniatureTreve, MiniatureVision } from "./treve-noel-1914/Miniature";
import { dureeShort as dureeShortTreve, SHORTS, ShortTreve } from "./treve-noel-1914/Shorts";
import { Auerstaedt, DUREE_TOTALE as DUREE_AUERSTAEDT } from "./auerstaedt/Auerstaedt";
import { AuerstaedtTest, DUREE_TEST } from "./auerstaedt/AuerstaedtTest";
import { Short1, SHORT1_DUREE, Short2, SHORT2_DUREE, Short3, SHORT3_DUREE, Short4, SHORT4_DUREE, Short5, SHORT5_DUREE } from "./auerstaedt/shorts/Shorts";
import { MiniatureM1, MiniatureM2, MiniatureM3, MiniatureM3b } from "./auerstaedt/Miniatures";
import { MINIATURES, MiniatureCocherel } from "./cocherel/Miniature";
import { dureeShort, SHORT_CLES, SHORT_COLLINE, SHORT_LAID, ShortCles, ShortColline, ShortLaid } from "./cocherel/Shorts";
import { Cocherel, DUREE_TOTALE as DUREE_COCHEREL } from "./cocherel/Cocherel";
import { Banniere, BannierePersonnages, Profil } from "./bir-hakeim/Chaine";
import { TestBillets } from "./liberation-paris/Billets";
import { MiniatureDesobeir, MiniatureDronne, MiniatureNueve } from "./liberation-paris/Miniatures";
import { SHORTS as SHORTS_LIB_PARIS } from "./liberation-paris/shorts/Shorts";
import { DUREE_TEST_ACCROCHE, DUREE_TOTALE as DUREE_LIB_PARIS, LiberationParis } from "./liberation-paris/LiberationParis";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BirHakeim"
        component={BirHakeim}
        durationInFrames={Math.ceil(DUREE_TOTALE * 24)}
        fps={24}
        width={1920}
        height={1080}
      />
      <Composition
        id="TreveNoel"
        component={TreveNoel}
        durationInFrames={Math.ceil(DUREE_TREVE * 24)}
        fps={24}
        width={1920}
        height={1080}
      />
      <Composition
        id="Cocherel"
        component={Cocherel}
        durationInFrames={Math.ceil(DUREE_COCHEREL * 24)}
        fps={24}
        width={1920}
        height={1080}
      />
      <Still id="Banniere" component={Banniere} width={2560} height={1440} />
      <Still id="BannierePersonnages" component={BannierePersonnages} width={2560} height={1440} />
      <Composition id="ShortAuerstaedt1" component={Short1} durationInFrames={Math.round(SHORT1_DUREE * 24)} fps={24} width={1080} height={1920} />
      <Composition id="ShortAuerstaedt4" component={Short4} durationInFrames={Math.round(SHORT4_DUREE * 24)} fps={24} width={1080} height={1920} />
      <Composition id="ShortAuerstaedt5" component={Short5} durationInFrames={Math.round(SHORT5_DUREE * 24)} fps={24} width={1080} height={1920} />
      <Composition id="ShortAuerstaedt2" component={Short2} durationInFrames={Math.round(SHORT2_DUREE * 24)} fps={24} width={1080} height={1920} />
      <Composition id="ShortAuerstaedt3" component={Short3} durationInFrames={Math.round(SHORT3_DUREE * 24)} fps={24} width={1080} height={1920} />
      <Still id="MiniatureAuerstaedtM1" component={MiniatureM1} width={1280} height={720} />
      <Still id="MiniatureAuerstaedtM2" component={MiniatureM2} width={1280} height={720} />
      <Still id="MiniatureAuerstaedtM3" component={MiniatureM3} width={1280} height={720} />
      <Still id="MiniatureAuerstaedtM3b" component={MiniatureM3b} width={1280} height={720} />
      <Still id="Profil" component={Profil} width={800} height={800} />
      <Still id="Miniature" component={Miniature} width={1280} height={720} defaultProps={{ grand: "16 JOURS", petit: "À 1 CONTRE 10" }} />
      <Still id="MiniatureTreve" component={MiniatureTreve} width={1280} height={720} defaultProps={{ grand: "NOËL 1914", bandeau: "INTERDIT" }} />
      <Still id="MiniatureVision" component={MiniatureVision} width={1280} height={720} defaultProps={{ bandeau: "LA TRÊVE DE NOËL" }} />
      {SHORTS.map((s) => (
        <Composition
          key={s.id}
          id={s.id}
          component={ShortTreve}
          durationInFrames={Math.ceil(dureeShortTreve(s.id) * 24)}
          fps={24}
          width={1080}
          height={1920}
          defaultProps={{ id: s.id }}
        />
      ))}
      <Composition id="Cocherel-Short-Laid" component={ShortLaid} durationInFrames={Math.ceil(dureeShort(SHORT_LAID) * 24)} fps={24} width={1080} height={1920} />
      <Composition id="Cocherel-Short-Colline" component={ShortColline} durationInFrames={Math.ceil(dureeShort(SHORT_COLLINE) * 24)} fps={24} width={1080} height={1920} />
      <Composition id="Cocherel-Short-Cles" component={ShortCles} durationInFrames={Math.ceil(dureeShort(SHORT_CLES) * 24)} fps={24} width={1080} height={1920} />
      {Object.entries(MINIATURES).map(([id, p]) => (
        <Still key={id} id={`Cocherel-${id}`} component={MiniatureCocherel} width={1280} height={720} defaultProps={p} />
      ))}
      {Object.entries(SHORTS_LIB_PARIS).map(([id, s]) => (
        <Composition key={id} id={id} component={s.Composant} durationInFrames={Math.ceil(s.duree * 24)} fps={24} width={1080} height={1920} />
      ))}
      <Still id="MiniatureNueve" component={MiniatureNueve} width={1280} height={720} />
      <Still id="MiniatureDesobeir" component={MiniatureDesobeir} width={1280} height={720} />
      <Still id="MiniatureDronne" component={MiniatureDronne} width={1280} height={720} />
      <Composition
        id="BirHakeimTest"
        component={BirHakeimTest}
        durationInFrames={35 * 24}
        fps={24}
        width={1920}
        height={1080}
      />
      <Composition
        id="Auerstaedt"
        component={Auerstaedt}
        durationInFrames={Math.ceil(DUREE_AUERSTAEDT * 24)}
        fps={24}
        width={1920}
        height={1080}
      />
      <Composition
        id="AuerstaedtTest"
        component={AuerstaedtTest}
        durationInFrames={Math.ceil(DUREE_TEST * 24)}
        fps={24}
        width={1920}
        height={1080}
      />
      <Composition id="LiberationParis" component={LiberationParis} durationInFrames={Math.ceil(DUREE_LIB_PARIS * 24)} fps={24} width={1920} height={1080} />
      <Composition id="LibParisTestAccroche" component={LiberationParis} durationInFrames={Math.ceil(DUREE_TEST_ACCROCHE * 24)} fps={24} width={1920} height={1080} />
      <Composition id="LibParisTestBillets" component={TestBillets} durationInFrames={8 * 24} fps={24} width={1920} height={1080} />
    </>
  );
};
