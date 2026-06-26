import { slides } from "./slides";
import { subtitleTemplateData } from "./subtitleTemplateData";
import { quizData } from "./quizData";
import {
  getBilingualSubtitleDurationFrames,
  getEnglishSubtitleDurationFrames,
  getShadowingDurationFrames,
  getTopicNarrationDurationFrames,
  getQuizNarrationDurationFrames,
} from "./audioTiming";

const isShadowingAudioSlide = (title: string) => {
  return title === "シャドーイング①" || title === "シャドーイング②";
};

export const getVideoDurationInFrames = () => {
  let total = 0;

  const beforeSubtitleSlides = slides.slice(0, 6);
  const quizReadySlide = slides[6];
  const endingSlides = slides.slice(7);

  for (let i = 0; i < beforeSubtitleSlides.length; i++) {
  const slide = beforeSubtitleSlides[i];
  const isTopicSlide = i === 1;

  if (isShadowingAudioSlide(slide.title)) {
    total += getShadowingDurationFrames();
  } else if (isTopicSlide) {
    total += getTopicNarrationDurationFrames();
  } else {
    total += slide.durationInFrames;
  }
}

  for (const line of subtitleTemplateData) {
    total += getEnglishSubtitleDurationFrames(line.englishAudioSrc);
  }

  for (const line of subtitleTemplateData) {
    total += getBilingualSubtitleDurationFrames(line.englishAudioSrc);
  }

  if (quizReadySlide) {
    total += quizReadySlide.durationInFrames;
  }

  for (const quiz of quizData) {
  total += getQuizNarrationDurationFrames(quiz.questionNumber);
  }

total += 180; // Answer
total += 240; // Key Phrases

  for (const slide of endingSlides) {
    total += slide.durationInFrames;
  }

  return total;
};