import { Composition } from "remotion";
import { GunnercfitIntro } from "./GunnercfitIntro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GunnercfitIntro"
        component={GunnercfitIntro}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
