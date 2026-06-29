import { AbsoluteFill, staticFile } from "remotion";
import { CharacterLayer } from "./CharacterLayer";

type TitleSlideProps = {
  title: string;
  subtitle?: string;
  showCharacters?: boolean;
};

export const TitleSlide: React.FC<TitleSlideProps> = ({
  title,
  subtitle,
  showCharacters = true,
}) => {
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
          boxShadow: "0 28px 80px rgba(0, 0, 0, 0.2)",
          border: "4px solid rgba(255, 255, 255, 0.95)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: "#8a5a2b",
            marginBottom: 30,
            letterSpacing: 2,
          }}
        >
          ENGLISH SHADOWING
        </div>

        <h1
          style={{
            fontSize: 64,
            lineHeight: 1.25,
            margin: 0,
            color: "#1f1f1f",
            whiteSpace: "pre-line",
            fontWeight: 900,
          }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            style={{
              fontSize: 34,
              lineHeight: 1.5,
              marginTop: 36,
              marginBottom: 0,
              color: "#444",
              whiteSpace: "pre-line",
              fontWeight: 600,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};