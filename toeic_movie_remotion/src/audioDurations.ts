export const audioDurations = {
  "audio/en-01.mp3": 2.4,
  "audio/en-02.mp3": 2.914,
  "audio/en-03.mp3": 4.208,
  "audio/en-04.mp3": 3.634,
  "audio/en-05.mp3": 3.744,
  "audio/en-06.mp3": 1.683,
  "audio/en-07.mp3": 4.625,
  "audio/en-08.mp3": 1.474,
  "audio/en-09.mp3": 2.08,
  "audio/en-10.mp3": 2.786,
  "audio/en-11.mp3": 3.68,
  "audio/en-12.mp3": 4.052,
  "audio/en-13.mp3": 3.568,
  "audio/en-14.mp3": 1.846,
  "audio/shadowing-english.mp3": 62.194,
  "audio/narration-topic.mp3": 24.277,
  "audio/narration-q1.mp3": 21.017,
  "audio/narration-q2.mp3": 29.864
} as const;

export type AudioSrc = keyof typeof audioDurations;
