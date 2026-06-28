import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

type BlankSlideProps = {
  durationInFrames: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
};

export const BlankSlide = ({
  durationInFrames,
  fadeIn,
  fadeOut,
}: BlankSlideProps) => {
  const frame = useCurrentFrame();

  // 30fps の 0.5秒 = 15フレーム
  const fadeFrames = 15;

  const fadeInDarkOpacity = fadeIn
    ? interpolate(frame, [0, fadeFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const fadeOutDarkOpacity = fadeOut
    ? interpolate(
        frame,
        [durationInFrames - fadeFrames, durationInFrames],
        [0, 1],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      )
    : 0;

  const darkOpacity = Math.max(fadeInDarkOpacity, fadeOutDarkOpacity);

  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url(${staticFile("images/background1.png")})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundColor: "black",
          opacity: darkOpacity,
          zIndex: 999,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};