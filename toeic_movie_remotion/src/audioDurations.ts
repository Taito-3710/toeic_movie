export const audioDurations = {
  "audio/en-01.mp3": 2.208,
  "audio/en-02.mp3": 2.891,
  "audio/en-03.mp3": 4.16,
  "audio/en-04.mp3": 3.657,
  "audio/en-05.mp3": 3.888,
  "audio/en-06.mp3": 1.776,
  "audio/en-07.mp3": 4.64,
  "audio/en-08.mp3": 1.393,
  "audio/en-09.mp3": 2.144,
  "audio/en-10.mp3": 2.694,
  "audio/en-11.mp3": 3.792,
  "audio/en-12.mp3": 3.913,
  "audio/en-13.mp3": 3.664,
  "audio/en-14.mp3": 1.811,
  "audio/narration-q1.mp3": 47.54,
  "audio/narration-q2.mp3": 55.621,
  "audio/narration-topic.mp3": 22.417,
  "audio/shadowing-english.mp3": 62.131,
} as const;

export type AudioSrc = keyof typeof audioDurations;