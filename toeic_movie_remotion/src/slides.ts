import { topicData } from "./topicData";

export type SlideData =
  | {
      type: "title" | "basic";
      title: string;
      subtitle?: string;
      body?: string;
      durationInFrames: number;
      fadeIn?: boolean;
      fadeOut?: boolean;
      showCharacters?: boolean;
    }
  | {
      type: "blank";
      durationInFrames: number;
      fadeIn?: boolean;
      fadeOut?: boolean;
    };

export const slides: SlideData[] = [
  {
    type: "title",
    title: "話せるから聞こえる\n英会話シャドーイング",
    subtitle: "声に出すから、リアルな映画が耳に入る",
    durationInFrames: 540,
    showCharacters: false,
  },
  {
  type: "basic",
  title: topicData.title,
  body: topicData.body,
  durationInFrames: topicData.durationInFrames,
  showCharacters: false,
  },
   {
    type: "basic",
    title: "実際にシャドーイング\nしてみよう",
    subtitle: "まずは何も見ずによく聞いてやってみよう\n※音声は2回流れます",
    durationInFrames: 270,
    fadeOut: true,
    showCharacters: false,
  },
  {
    type: "basic",
    title: "シャドーイング①",
    subtitle: "まずは何も見ずによく聞いてみよう",
    durationInFrames: 150,
    fadeIn: true,
  },
  {
    type: "basic",
    title: "シャドーイング②",
    subtitle: "もう一度、音の流れを意識して\n聞いてみよう",
    durationInFrames: 150,
  },
  {
    type: "basic",
    title: "英文を確認しながら\nシャドーイング",
    subtitle: "次は英語字幕を見ながら、\n声に出して練習してみよう",
    durationInFrames: 240,
  },
  {
    type: "basic",
    title: "次は確認問題",
    subtitle: "何も見ずに問題を解いてみよう。",
    durationInFrames: 160,
  },
  {
    type: "basic",
    title: "おつかれさまでした！",
    subtitle: "今日の英語を、もう一度声に出して\n復習してみよう",
    durationInFrames: 240,
    fadeOut: true,
  },
  {
    type: "blank",
    durationInFrames: 360,
    fadeIn: true,
  }
];

