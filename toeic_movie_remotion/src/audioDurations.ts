export const audioDurations = {
  "audio/en-01.mp3": 2.768,
  "audio/en-02.mp3": 1.683,
  "audio/en-03.mp3": 3.008,
  "audio/en-04.mp3": 1.498,
  "audio/en-05.mp3": 3.168,
  "audio/en-06.mp3": 2.438,
  "audio/en-07.mp3": 3.808,
  "audio/en-08.mp3": 2.682,
  "audio/en-09.mp3": 2.896,
  "audio/en-10.mp3": 2.995,
  "audio/en-11.mp3": 3.36,
  "audio/en-12.mp3": 2.461,
  "audio/en-13.mp3": 3.088,
  "audio/en-14.mp3": 2.821,
  "audio/narration-q1.mp3": 53.02,
  "audio/narration-q2.mp3": 56.666,
  "audio/narration-topic.mp3": 26.155,
  "audio/shadowing-english.mp3": 58.176,
} as const;

export type AudioSrc = keyof typeof audioDurations;