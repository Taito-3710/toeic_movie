import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";
import { getVideoDurationInFrames } from "./videoTiming";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ToeicMovie"
        component={MainVideo}
        durationInFrames={getVideoDurationInFrames()}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};