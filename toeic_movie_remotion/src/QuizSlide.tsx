import { AbsoluteFill, staticFile } from "remotion";
import { CharacterLayer } from "./CharacterLayer";
import type { QuizChoice } from "./quizData";

type QuizSlideProps = {
  questionNumber: number;
  question: string;
  choices: QuizChoice[];
};

export const QuizSlide: React.FC<QuizSlideProps> = ({
  questionNumber,
  question,
  choices,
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
          padding: "58px 70px",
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
            fontSize: 32,
            fontWeight: 900,
            color: "#8a5a2b",
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          Question {questionNumber}
        </div>

        <div
          style={{
            fontSize: question.length > 55 ? 36 : 42,
            lineHeight: 1.35,
            fontWeight: 900,
            color: "#202020",
            textAlign: "center",
            marginBottom: 34,
          }}
        >
          {question}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {choices.map((choice) => (
            <div
              key={choice.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: "rgba(255, 255, 255, 0.52)",
                borderRadius: 20,
                padding: "14px 22px",
                border: "2px solid rgba(255, 255, 255, 0.65)",
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 999,
                  backgroundColor: "rgba(32, 32, 32, 0.86)",
                  color: "white",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: 25,
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                {choice.label}
              </div>

              <div
                style={{
                  fontSize: choice.text.length > 45 ? 25 : 28,
                  lineHeight: 1.3,
                  fontWeight: 750,
                  color: "#222",
                }}
              >
                {choice.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};