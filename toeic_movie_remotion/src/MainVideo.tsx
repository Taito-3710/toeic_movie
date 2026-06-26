import { Audio, Sequence, staticFile } from "remotion";
import { BasicSlide } from "./BasicSlide";
import { TitleSlide } from "./TitleSlide";
import { slides } from "./slides";
import { subtitleTemplateData } from "./subtitleTemplateData";
import { SubtitleSlide } from "./SubtitleSlide";
import { quizData } from "./quizData";
import { QuizSlide } from "./QuizSlide";
import { AnswerSlide } from "./AnswerSlide";
import { keyPhraseData } from "./keyPhraseData";
import { KeyPhrasesSlide } from "./KeyPhrasesSlide";
import {
  getBilingualSubtitleDurationFrames,
  getEnglishSubtitleDurationFrames,
  getShadowingDurationFrames,
  getTopicNarrationDurationFrames,
  getQuizNarrationDurationFrames,
} from "./audioTiming";

const ANSWER_DURATION = 180;
const KEY_PHRASES_DURATION = 240;

const TOPIC_NARRATION_AUDIO_SRC = "audio/narration-topic.mp3";
const SHADOWING_AUDIO_SRC = "audio/shadowing-english.mp3";

const isShadowingAudioSlide = (slide: (typeof slides)[number]) => {
  return slide.title === "シャドーイング①" || slide.title === "シャドーイング②";
};

const renderFixedSlide = (slide: (typeof slides)[number]) => {
  if (slide.type === "title") {
    return <TitleSlide title={slide.title} subtitle={slide.subtitle} />;
  }

  return (
    <BasicSlide
      title={slide.title}
      subtitle={slide.subtitle}
      body={slide.body}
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

        // slides.ts の2枚目が「今日の話題」
        const isTopicSlide = index === 1;
        const isShadowingSlide = isShadowingAudioSlide(slide);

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
            {isTopicSlide && (
              <Audio src={staticFile(TOPIC_NARRATION_AUDIO_SRC)} />
            )}

            {isShadowingSlide && (
              <Audio src={staticFile(SHADOWING_AUDIO_SRC)} />
            )}

            {renderFixedSlide(slide)}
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
            <Audio src={staticFile(line.englishAudioSrc)} />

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
            <Audio src={staticFile(line.englishAudioSrc)} />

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
          currentFrame += quizReadySlide.durationInFrames;

          return (
            <Sequence
              key="quiz-ready"
              from={from}
              durationInFrames={quizReadySlide.durationInFrames}
            >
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
            <AnswerSlide quizzes={quizData} />
          </Sequence>
        );
      })()}

      {(() => {
        const from = currentFrame;
        currentFrame += KEY_PHRASES_DURATION;

        return (
          <Sequence
            key="key-phrases"
            from={from}
            durationInFrames={KEY_PHRASES_DURATION}
          >
            <KeyPhrasesSlide phrases={keyPhraseData} />
          </Sequence>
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
            {renderFixedSlide(slide)}
          </Sequence>
        );
      })}
    </>
  );
};