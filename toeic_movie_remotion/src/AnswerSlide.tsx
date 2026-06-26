import { AbsoluteFill, staticFile } from "remotion";
import { CharacterLayer } from "./CharacterLayer";
import type { QuizData } from "./quizData";

type AnswerSlideProps = {
  quizzes: QuizData[];
};

export const AnswerSlide: React.FC<AnswerSlideProps> = ({ quizzes }) => {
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
            fontSize: 46,
            fontWeight: 900,
            color: "#202020",
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          答え
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {quizzes.map((quiz) => {
            const correctChoice = quiz.choices.find(
              (choice) => choice.label === quiz.answer
            );

            return (
              <div
                key={quiz.questionNumber}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.55)",
                  borderRadius: 24,
                  padding: "24px 30px",
                  border: "2px solid rgba(255, 255, 255, 0.72)",
                }}
              >
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 900,
                    color: "#8a5a2b",
                    marginBottom: 12,
                  }}
                >
                  Question {quiz.questionNumber}
                </div>

                <div
                  style={{
                    fontSize:
                      correctChoice && correctChoice.text.length > 55
                        ? 30
                        : 36,
                    lineHeight: 1.35,
                    fontWeight: 900,
                    color: "#202020",
                  }}
                >
                  {quiz.answer}.{" "}
                  {correctChoice
                    ? correctChoice.text
                    : "答えデータが見つかりません"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};