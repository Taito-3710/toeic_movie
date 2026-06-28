import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type BlankSlideProps = {
  durationInFrames: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
};

export const BlankSlide: React.FC<BlankSlideProps> = ({
  durationInFrames,
  fadeIn,
  fadeOut,
}) => {
  const frame = useCurrentFrame();
  const fadeFrames = 24;

  const fadeInOpacity = fadeIn
    ? interpolate(frame, [0, fadeFrames], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;

  const fadeOutOpacity = fadeOut
    ? interpolate(
        frame,
        [durationInFrames - fadeFrames, durationInFrames],
        [1, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      )
    : 1;

  const opacity = fadeInOpacity * fadeOutOpacity;

  return (
    <AbsoluteFill
      style={{
        opacity,
        background: "linear-gradient(135deg, #111827, #1f2937)",
      }}
    />
  );
};