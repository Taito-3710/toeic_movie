import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CharacterLayer } from "./CharacterLayer";

type BasicSlideProps = {
  title: string;
  subtitle?: string;
  body?: string;
  durationInFrames?: number;
  fadeIn?: boolean;
  fadeOut?: boolean;
  showCharacters?: boolean;
};

export const BasicSlide: React.FC<BasicSlideProps> = ({
  title,
  subtitle,
  body,
  durationInFrames,
  fadeIn,
  fadeOut,
  showCharacters = true,
}) => {
  const frame = useCurrentFrame();
  const fadeFrames = 15;
  const slideDuration = durationInFrames ?? 150;

  const fadeInDarkOpacity = fadeIn
  ? interpolate(frame, [0, fadeFrames], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  : 0;

const fadeOutDarkOpacity = fadeOut
  ? interpolate(
      frame,
      [slideDuration - fadeFrames, slideDuration],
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
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily:
          '"Yu Gothic", "YuGothic", "Hiragino Sans", "Meiryo", sans-serif',
      }}
    >
      {showCharacters && <CharacterLayer />}

      <div
        style={{
          width: 840,
          minHeight: 520,
          backgroundColor: "rgba(255, 255, 255, 0.6)",
          borderRadius: 42,
          padding: "70px 80px",
          boxShadow: "0 24px 70px rgba(0, 0, 0, 0.16)",
          border: "3px solid rgba(255, 255, 255, 0.9)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: 54,
            lineHeight: 1.25,
            margin: 0,
            color: "#202020",
            whiteSpace: "pre-line",
            fontWeight: 800,
          }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            style={{
              fontSize: 34,
              lineHeight: 1.5,
              marginTop: 34,
              marginBottom: 0,
              color: "#444",
              whiteSpace: "pre-line",
              fontWeight: 600,
            }}
          >
            {subtitle}
          </p>
        )}

        {body && (
          <p
            style={{
              fontSize: 30,
              lineHeight: 1.75,
              marginTop: 38,
              marginBottom: 0,
              color: "#333",
              whiteSpace: "pre-line",
              fontWeight: 500,
              maxWidth: 820,
            }}
          >
            {body}
          </p>
        )}
            </div>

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