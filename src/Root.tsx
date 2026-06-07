import "./styles/global.css";
import { Composition } from "remotion";
import { CVScoreMotion } from "./CVScoreMotion";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CVScoreMotion"
        component={CVScoreMotion}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
