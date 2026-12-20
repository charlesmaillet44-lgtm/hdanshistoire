import { Composition, Still } from "remotion";
import { BirHakeim, DUREE_TOTALE } from "./bir-hakeim/BirHakeim";
import { BirHakeimTest } from "./bir-hakeim/BirHakeimTest";
import { Miniature } from "./bir-hakeim/Miniature";
import { Banniere, BannierePersonnages, Profil } from "./bir-hakeim/Chaine";
import { TestBillets } from "./liberation-paris/Billets";
import { MiniatureDesobeir, MiniatureDronne, MiniatureNueve } from "./liberation-paris/Miniatures";
import { SHORTS } from "./liberation-paris/shorts/Shorts";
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
      <Still id="Banniere" component={Banniere} width={2560} height={1440} />
      <Still id="BannierePersonnages" component={BannierePersonnages} width={2560} height={1440} />
      <Still id="Profil" component={Profil} width={800} height={800} />
      <Still id="Miniature" component={Miniature} width={1280} height={720} defaultProps={{ grand: "16 JOURS", petit: "À 1 CONTRE 10" }} />
      {Object.entries(SHORTS).map(([id, s]) => (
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
      <Composition id="LiberationParis" component={LiberationParis} durationInFrames={Math.ceil(DUREE_LIB_PARIS * 24)} fps={24} width={1920} height={1080} />
      <Composition id="LibParisTestAccroche" component={LiberationParis} durationInFrames={Math.ceil(DUREE_TEST_ACCROCHE * 24)} fps={24} width={1920} height={1080} />
      <Composition id="LibParisTestBillets" component={TestBillets} durationInFrames={8 * 24} fps={24} width={1920} height={1080} />
    </>
  );
};
