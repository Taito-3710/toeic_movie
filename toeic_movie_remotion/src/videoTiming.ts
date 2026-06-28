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

const isShadowingAudioSlide = (slide: (typeof slides)[number]) => {
  if (slide.type === "blank") {
    return false;
  }

  return slide.title === "シャドーイング①" || slide.title === "シャドーイング②";
};

export const getVideoDurationInFrames = () => {
  let total = 0;

  const beforeSubtitleSlides = slides.slice(0, 6);
  const quizReadySlide = slides[6];
  const endingSlides = slides.slice(7);

  for (let i = 0; i < beforeSubtitleSlides.length; i++) {
  const slide = beforeSubtitleSlides[i];
  const isTopicSlide = i === 1;

  if (isShadowingAudioSlide(slide)) {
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
    total += 240;
  }

  for (const quiz of quizData) {
  total += getQuizNarrationDurationFrames(quiz.questionNumber);
  }

total += 360; // Answer
total += 360; // Key Phrases

  for (const slide of endingSlides) {
    total += slide.durationInFrames;
  }

  return total;
};