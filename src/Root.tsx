import { Composition, Still } from "remotion";
import { BirHakeim, DUREE_TOTALE } from "./bir-hakeim/BirHakeim";
import { BirHakeimTest } from "./bir-hakeim/BirHakeimTest";
import { Miniature } from "./bir-hakeim/Miniature";
import { MINIATURES, MiniatureCocherel } from "./cocherel/Miniature";
import { Cocherel, DUREE_TOTALE as DUREE_COCHEREL } from "./cocherel/Cocherel";
import { Banniere, BannierePersonnages, Profil } from "./bir-hakeim/Chaine";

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
        id="Cocherel"
        component={Cocherel}
        durationInFrames={Math.ceil(DUREE_COCHEREL * 24)}
        fps={24}
        width={1920}
        height={1080}
      />
      <Still id="Banniere" component={Banniere} width={2560} height={1440} />
      <Still id="BannierePersonnages" component={BannierePersonnages} width={2560} height={1440} />
      <Still id="Profil" component={Profil} width={800} height={800} />
      <Still id="Miniature" component={Miniature} width={1280} height={720} defaultProps={{ grand: "16 JOURS", petit: "À 1 CONTRE 10" }} />
      {Object.entries(MINIATURES).map(([id, p]) => (
        <Still key={id} id={`Cocherel-${id}`} component={MiniatureCocherel} width={1280} height={720} defaultProps={p} />
      ))}
      <Composition
        id="BirHakeimTest"
        component={BirHakeimTest}
        durationInFrames={35 * 24}
        fps={24}
        width={1920}
        height={1080}
      />
    </>
  );
};
