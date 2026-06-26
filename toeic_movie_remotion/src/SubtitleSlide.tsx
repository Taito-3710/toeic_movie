import { AbsoluteFill, staticFile } from "remotion";
import { CharacterLayer } from "./CharacterLayer";

type SubtitleSlideProps = {
  speaker: "TAKA" | "YOSHI";
  english: string;
  japanese?: string;
  showJapanese?: boolean;
};

export const SubtitleSlide: React.FC<SubtitleSlideProps> = ({
  speaker,
  english,
  japanese,
  showJapanese = false,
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

      <CharacterLayer activeSpeaker={speaker} />

      <div
        style={{
          width: 840,
          minHeight: 520,
          backgroundColor: "rgba(255, 255, 255, 0.5)",
          borderRadius: 42,
          padding: "70px 80px",
          boxShadow: "0 24px 70px rgba(0, 0, 0, 0.16)",
          border: "3px solid rgba(255, 255, 255, 0.9)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 800,
            color: speaker === "TAKA" ? "#1f4f8f" : "#8f4a1f",
            marginBottom: 34,
            letterSpacing: 1.5,
          }}
        >
          {speaker}
        </div>

        <div
          style={{
            fontSize: english.length > 75 ? 38 : 44,
            lineHeight: 1.35,
            fontWeight: 800,
            color: "#202020",
            whiteSpace: "pre-line",
            maxWidth: 820,
          }}
        >
          {english}
        </div>

        {showJapanese && japanese && (
          <div
            style={{
              marginTop: 42,
              fontSize: japanese.length > 45 ? 27 : 31,
              lineHeight: 1.55,
              fontWeight: 700,
              color: "#333",
              whiteSpace: "pre-line",
              maxWidth: 820,
            }}
          >
            {japanese}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};