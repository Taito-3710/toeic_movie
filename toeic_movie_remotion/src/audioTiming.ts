import { audioDurations } from "./audioDurations";

export const FPS = 30;

// 英語字幕・英日字幕スライドだけ、音声終了後に1.5秒残す
export const SUBTITLE_EXTRA_SECONDS = 1.5;
export const SUBTITLE_EXTRA_FRAMES = SUBTITLE_EXTRA_SECONDS * FPS;

// 今日の話題・シャドーイング・クイズ音声のあとに3秒残す
export const NARRATION_EXTRA_SECONDS = 3;
export const NARRATION_EXTRA_FRAMES = NARRATION_EXTRA_SECONDS * FPS;

export const secondsToFrames = (seconds: number) => {
  return Math.ceil(seconds * FPS);
};

export const getAudioDurationSeconds = (audioSrc: string) => {
  return audioDurations[audioSrc as keyof typeof audioDurations] ?? 3;
};

export const getAudioDurationFrames = (audioSrc: string) => {
  return secondsToFrames(getAudioDurationSeconds(audioSrc));
};

export const getEnglishSubtitleDurationFrames = (audioSrc: string) => {
  return getAudioDurationFrames(audioSrc) + SUBTITLE_EXTRA_FRAMES;
};

export const getBilingualSubtitleDurationFrames = (audioSrc: string) => {
  return getAudioDurationFrames(audioSrc) + SUBTITLE_EXTRA_FRAMES;
};

export const getShadowingDurationFrames = () => {
  return getAudioDurationFrames("audio/shadowing-english.mp3") + NARRATION_EXTRA_FRAMES;
};

export const getTopicNarrationDurationFrames = () => {
  return getAudioDurationFrames("audio/narration-topic.mp3") + NARRATION_EXTRA_FRAMES;
};

export const getQuizNarrationDurationFrames = (questionNumber: number) => {
  return getAudioDurationFrames(`audio/narration-q${questionNumber}.mp3`) + NARRATION_EXTRA_FRAMES;
};