import { Audio, Sequence, staticFile, interpolate } from "remotion";
import { BasicSlide } from "./BasicSlide";
import { TitleSlide } from "./TitleSlide";
import { BlankSlide } from "./BlankSlide";
import { slides } from "./slides";
import { subtitleTemplateData } from "./subtitleTemplateData";
import { SubtitleSlide } from "./SubtitleSlide";
import { quizData } from "./quizData";
import { QuizSlide } from "./QuizSlide";
import { AnswerSlide } from "./AnswerSlide";
import { keyPhraseData } from "./keyPhraseData";
import { KeyPhrasesSlide } from "./KeyPhrasesSlide";
import {
  SUBTITLE_AUDIO_DELAY_FRAMES,
  NARRATION_AUDIO_DELAY_FRAMES,
  getBilingualSubtitleDurationFrames,
  getEnglishSubtitleDurationFrames,
  getShadowingDurationFrames,
  getTopicNarrationDurationFrames,
  getQuizNarrationDurationFrames,
} from "./audioTiming";

const ANSWER_DURATION = 360;
const KEY_PHRASES_DURATION = 360;
const QUIZ_READY_DURATION = 240;

const TOPIC_NARRATION_AUDIO_SRC = "audio/narration-topic.mp3";
const SHADOWING_AUDIO_SRC = "audio/shadowing-english.mp3";

const isShadowingAudioSlide = (slide: (typeof slides)[number]) => {
  if (slide.type === "blank") {
    return false;
  }

  return slide.title === "シャドーイング①" || slide.title === "シャドーイング②";
};

const renderFixedSlide = (
  slide: (typeof slides)[number],
  showCharacters = true
) => {
if (slide.type === "blank") {
    return (
      <BlankSlide
        durationInFrames={slide.durationInFrames}
        fadeIn={slide.fadeIn}
        fadeOut={slide.fadeOut}
      />
    );
  }

  if (slide.type === "title") {
  return (
    <TitleSlide
      title={slide.title}
      subtitle={slide.subtitle}
      showCharacters={showCharacters}
    />
  );
}

 return (
  <BasicSlide
    title={slide.title}
    subtitle={slide.subtitle}
    body={slide.body}
    durationInFrames={slide.durationInFrames}
    fadeIn={slide.fadeIn}
    fadeOut={slide.fadeOut}
    showCharacters={showCharacters}
  />
);
};

export const MainVideo: React.FC = () => {
  let currentFrame = 0;

  const beforeSubtitleSlides = slides.slice(0, 6);
  const quizReadySlide = slides[6];
  const endingSlides = slides.slice(7);

  return (
    <>
      {beforeSubtitleSlides.map((slide, index) => {
  const from = currentFrame;

  // slides.ts の1枚目が「タイトル」
  const isTitleSlide = index === 0;

  // slides.ts の2枚目が「今日の話題」
  const isTopicSlide = index === 1;
  const isShadowingSlide = isShadowingAudioSlide(slide);
  const isShadowingIntroSlide = index === 2;
  const showCharacters = index >= 3;

        const durationInFrames = isTopicSlide
          ? getTopicNarrationDurationFrames()
          : isShadowingSlide
            ? getShadowingDurationFrames()
            : slide.durationInFrames;

        currentFrame += durationInFrames;

       return (
  <Sequence
    key={`before-${index}`}
    from={from}
    durationInFrames={durationInFrames}
  >
    {isTitleSlide && (
      <Audio
        src={staticFile("audio/introbgm.mp3")}
        volume={(frame) =>
          interpolate(
            frame,
            [Math.max(0, durationInFrames - 45), durationInFrames],
            [0.05, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          )
        }
      />
    )}

    {isTopicSlide && (
      <Sequence
        from={NARRATION_AUDIO_DELAY_FRAMES}
        durationInFrames={durationInFrames - NARRATION_AUDIO_DELAY_FRAMES}
      >
        <Audio src={staticFile(TOPIC_NARRATION_AUDIO_SRC)} />
      </Sequence>
    )}

            {isShadowingSlide && (
              <Sequence
                from={NARRATION_AUDIO_DELAY_FRAMES}
                durationInFrames={durationInFrames - NARRATION_AUDIO_DELAY_FRAMES}
              >
                <Audio src={staticFile(SHADOWING_AUDIO_SRC)} />
              </Sequence>
            )}

            {isShadowingIntroSlide && (
              <>
                <Sequence from={30}>
                  <Audio src={staticFile("audio/jp_001.mp3")} />
                </Sequence>

                <Sequence from={150}>
                  <Audio src={staticFile("audio/jp_002.mp3")} />
                </Sequence>
              </>
            )}
            {index === 0 && (
  <>
    <Sequence from={30}>
      <Audio src={staticFile("audio/014_No.7（ノーマル）_皆さん、こんにちは。.mp3")} />
    </Sequence>

    <Sequence from={100}>
      <Audio src={staticFile("audio/015_No.7（ノーマル）_話せるから聞こえる….mp3")} />
    </Sequence>

  <Sequence from={190}>
  <Audio src={staticFile("audio/jp_016_today_shadowing.mp3")} />
</Sequence>

   <Sequence from={290}>
  <Audio src={staticFile("audio/jp_017_today_topic.mp3")} />
</Sequence>

    <Sequence from={400}>
      <Audio src={staticFile("audio/018_No.7（ノーマル）_今日は何の話題かな.mp3")} />
    </Sequence>

    <Sequence from={460}>
  <Audio src={staticFile("audio/jp_019_lets_go.mp3")} />
</Sequence>
  </>
)}
            {index === 5 && (
  <>
    <Sequence from={0}>
      <Audio src={staticFile("audio/jp_003.mp3")} />
    </Sequence>

    <Sequence from={120}>
      <Audio src={staticFile("audio/jp_004.mp3")} />
    </Sequence>
  </>
)}

            {renderFixedSlide(slide, showCharacters)}
          </Sequence>
        );
      })}

        {subtitleTemplateData.map((line, index) => {
          const from = currentFrame;
          const durationInFrames = getEnglishSubtitleDurationFrames(
          line.englishAudioSrc
        );

        currentFrame += durationInFrames;

        return (
          <Sequence
            key={`english-${index}`}
            from={from}
            durationInFrames={durationInFrames}
          >
            <Sequence
              from={SUBTITLE_AUDIO_DELAY_FRAMES}
              durationInFrames={durationInFrames - SUBTITLE_AUDIO_DELAY_FRAMES}
>
              <Audio src={staticFile(line.englishAudioSrc)} />
            </Sequence>

            <SubtitleSlide
              speaker={line.speaker}
              english={line.english}
              japanese={line.japanese}
              showJapanese={false}
            />
          </Sequence>
        );
      })}

            {subtitleTemplateData.map((line, index) => {
        const from = currentFrame;
        const durationInFrames = getBilingualSubtitleDurationFrames(
          line.englishAudioSrc
        );

        currentFrame += durationInFrames;

        return (
          <Sequence
            key={`bilingual-${index}`}
            from={from}
            durationInFrames={durationInFrames}
          >
            <Sequence
              from={SUBTITLE_AUDIO_DELAY_FRAMES}
              durationInFrames={durationInFrames - SUBTITLE_AUDIO_DELAY_FRAMES}
            >
              <Audio src={staticFile(line.englishAudioSrc)} />
            </Sequence>

            <SubtitleSlide
              speaker={line.speaker}
              english={line.english}
              japanese={line.japanese}
              showJapanese={true}
            />
          </Sequence>
        );
      })}

      {quizReadySlide &&
        (() => {
          const from = currentFrame;
          currentFrame += QUIZ_READY_DURATION;

          return (
            <Sequence
              key="quiz-ready"
              from={from}
              durationInFrames={QUIZ_READY_DURATION}
            >
              <Sequence from={0}>
                <Audio src={staticFile("audio/jp_005.mp3")} />
              </Sequence>

              <Sequence from={90}>
                <Audio src={staticFile("audio/jp_006.mp3")} />
              </Sequence>

              <Sequence from={135}>
                <Audio src={staticFile("audio/jp_007.mp3")} />
              </Sequence>

              {renderFixedSlide(quizReadySlide)}
            </Sequence>
          );
        })()}

      {quizData.map((quiz) => {
        const from = currentFrame;

        const quizAudioSrc = `audio/narration-q${quiz.questionNumber}.mp3`;
        const durationInFrames = getQuizNarrationDurationFrames(
          quiz.questionNumber
        );

        currentFrame += durationInFrames;

        return (
          <Sequence
            key={`quiz-${quiz.questionNumber}`}
            from={from}
            durationInFrames={durationInFrames}
          >
            <Audio src={staticFile(quizAudioSrc)} />

            <QuizSlide
              questionNumber={quiz.questionNumber}
              question={quiz.question}
              choices={quiz.choices}
            />
          </Sequence>
        );
      })}

      {(() => {
        const from = currentFrame;
        currentFrame += ANSWER_DURATION;

        return (
          <Sequence
            key="answer"
            from={from}
            durationInFrames={ANSWER_DURATION}
          >
            <Audio src={staticFile("audio/013_No.7（ノーマル）_答えを確認してね。.mp3")} />

            <AnswerSlide quizzes={quizData} />
          </Sequence>
        );
      })()}

     {(() => {
        const from = currentFrame;

        const endingBgmDurationInFrames =
        KEY_PHRASES_DURATION +
        endingSlides.reduce((total, slide) => {
          return total + slide.durationInFrames;
        }, 0);

  currentFrame += KEY_PHRASES_DURATION;

  return (
    <>
      <Sequence
        key="ending-bgm"
        from={from}
        durationInFrames={endingBgmDurationInFrames}
      >
        <Audio
  src={staticFile("audio/endingbgm.mp3")}
  volume={(frame) =>
    interpolate(
      frame,
      [
        0,
        30,
        Math.max(0, endingBgmDurationInFrames - 45),
        endingBgmDurationInFrames,
      ],
      [0, 0.05, 0.05, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    )
  }
/>
      </Sequence>

      <Sequence
        key="key-phrases"
        from={from}
        durationInFrames={KEY_PHRASES_DURATION}
      >
        <Sequence from={0}>
          <Audio src={staticFile("audio/jp_008.mp3")} />
        </Sequence>

        <Sequence from={75}>
          <Audio src={staticFile("audio/jp_009.mp3")} />
        </Sequence>

        <KeyPhrasesSlide phrases={keyPhraseData} />
      </Sequence>
    </>
  );
})()}

      {endingSlides.map((slide, index) => {
  const from = currentFrame;
  currentFrame += slide.durationInFrames;

  return (
    <Sequence
      key={`after-${index}`}
      from={from}
      durationInFrames={slide.durationInFrames}
    >
      {index === 0 && (
        <>
          <Sequence from={0}>
            <Audio src={staticFile("audio/jp_010.mp3")} />
          </Sequence>

          <Sequence from={60}>
            <Audio src={staticFile("audio/jp_011.mp3")} />
          </Sequence>

          <Sequence from={105}>
            <Audio src={staticFile("audio/jp_012.mp3")} />
          </Sequence>
        </>
      )}

      {renderFixedSlide(slide)}
    </Sequence>
  );
})}
    </>
  );
};