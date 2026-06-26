export const audioDurations = {
  "audio/en-01.mp3": 2.208,
  "audio/en-02.mp3": 2.844,
  "audio/en-03.mp3": 4.224,
  "audio/en-04.mp3": 3.773,
  "audio/en-05.mp3": 3.904,
  "audio/en-06.mp3": 1.695,
  "audio/en-07.mp3": 4.8,
  "audio/en-08.mp3": 1.486,
  "audio/en-09.mp3": 2.224,
  "audio/en-10.mp3": 2.786,
  "audio/en-11.mp3": 3.76,
  "audio/en-12.mp3": 3.959,
  "audio/en-13.mp3": 3.552,
  "audio/en-14.mp3": 1.741,
  "audio/shadowing-english.mp3": 62.458,
  "audio/narration-topic.mp3": 24.672,
  "audio/narration-q1.mp3": 20.808,
  "audio/narration-q2.mp3": 29.794
} as const;

export type AudioSrc = keyof typeof audioDurations;
