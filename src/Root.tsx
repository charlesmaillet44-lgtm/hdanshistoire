import { Composition, Still } from "remotion";
import { BirHakeim, DUREE_TOTALE } from "./bir-hakeim/BirHakeim";
import { BirHakeimTest } from "./bir-hakeim/BirHakeimTest";
import { TreveNoel, DUREE_TOTALE as DUREE_TREVE } from "./treve-noel-1914/TreveNoel";
import { Miniature } from "./bir-hakeim/Miniature";
import { MiniatureTreve, MiniatureVision } from "./treve-noel-1914/Miniature";
import { dureeShort, SHORTS, ShortTreve } from "./treve-noel-1914/Shorts";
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
        id="TreveNoel"
        component={TreveNoel}
        durationInFrames={Math.ceil(DUREE_TREVE * 24)}
        fps={24}
        width={1920}
        height={1080}
      />
      <Still id="Banniere" component={Banniere} width={2560} height={1440} />
      <Still id="BannierePersonnages" component={BannierePersonnages} width={2560} height={1440} />
      <Still id="Profil" component={Profil} width={800} height={800} />
      <Still id="Miniature" component={Miniature} width={1280} height={720} defaultProps={{ grand: "16 JOURS", petit: "À 1 CONTRE 10" }} />
      <Still id="MiniatureTreve" component={MiniatureTreve} width={1280} height={720} defaultProps={{ grand: "NOËL 1914", bandeau: "INTERDIT" }} />
      <Still id="MiniatureVision" component={MiniatureVision} width={1280} height={720} defaultProps={{ bandeau: "LA TRÊVE DE NOËL" }} />
      {SHORTS.map((s) => (
        <Composition
          key={s.id}
          id={s.id}
          component={ShortTreve}
          durationInFrames={Math.ceil(dureeShort(s.id) * 24)}
          fps={24}
          width={1080}
          height={1920}
          defaultProps={{ id: s.id }}
        />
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
