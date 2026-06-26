import { AbsoluteFill, staticFile } from "remotion";
import { CharacterLayer } from "./CharacterLayer";
import type { KeyPhrase } from "./keyPhraseData";

type KeyPhrasesSlideProps = {
  phrases: KeyPhrase[];
};

export const KeyPhrasesSlide: React.FC<KeyPhrasesSlideProps> = ({
  phrases,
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
      <CharacterLayer />

      <div
        style={{
          width: 840,
          minHeight: 520,
          backgroundColor: "rgba(255, 255, 255, 0.5)",
          borderRadius: 42,
          padding: "48px 64px",
          boxShadow: "0 24px 70px rgba(0, 0, 0, 0.16)",
          border: "3px solid rgba(255, 255, 255, 0.9)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontSize: 40,
            fontWeight: 900,
            color: "#202020",
            textAlign: "center",
            marginBottom: 26,
          }}
        >
          今日の重要フレーズ
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {phrases.map((item, index) => (
            <div
              key={item.phrase}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.55)",
                borderRadius: 22,
                padding: "16px 22px",
                border: "2px solid rgba(255, 255, 255, 0.72)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 900,
                    color: "#8a5a2b",
                    flexShrink: 0,
                  }}
                >
                  {index + 1}.
                </div>

                <div
                  style={{
                    fontSize: 31,
                    fontWeight: 900,
                    color: "#202020",
                  }}
                >
                  {item.phrase}
                </div>
              </div>

              <div
                style={{
                  fontSize: 23,
                  lineHeight: 1.35,
                  fontWeight: 750,
                  color: "#333",
                  marginBottom: 6,
                }}
              >
                意味：{item.meaning}
              </div>

              <div
                style={{
                  fontSize: 21,
                  lineHeight: 1.35,
                  fontWeight: 650,
                  color: "#333",
                  marginBottom: 6,
                }}
              >
                メモ：{item.memo}
              </div>

              <div
                style={{
                  fontSize: 20,
                  lineHeight: 1.3,
                  fontWeight: 650,
                  color: "#444",
                }}
              >
                例：{item.example}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};