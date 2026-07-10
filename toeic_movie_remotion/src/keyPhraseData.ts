export type KeyPhrase = {
  phrase: string;
  meaning: string;
  memo: string;
  example: string;
};

export const keyPhraseData: KeyPhrase[] = [
  {
    phrase: "I’m thinking about it.",
    meaning: "考え中／迷ってる",
    memo: "誘い・予定・買い物など、まだ決めていない時に使える。",
    example: "I’m thinking about it.",
  },
  {
    phrase: "I’m a little worried about ～.",
    meaning: "～が少し心配",
    memo: "天気・人混み・テスト・値段など色々入れ替えられる",
    example: "I’m a little worried about the crowds.",
  },
  {
    phrase: "～ is too good to ignore.",
    meaning: "～が良すぎて無視できない",
    memo: "食べ物・チャンス・アイデア・景色など、良すぎて見逃せないものに幅広く使える。",
    example: "It smells too good to ignore.",
  },
];