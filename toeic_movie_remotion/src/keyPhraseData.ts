export type KeyPhrase = {
  phrase: string;
  meaning: string;
  memo: string;
  example: string;
};

export const keyPhraseData: KeyPhrase[] = [
  {
    phrase: "Same here.",
    meaning: "私も同じ。／こっちも同じ。",
    memo: "相手の発言に「自分もそう」と返すときに使える。",
    example: "A: I’m so tired today. / B: Same here.",
  },
  {
    phrase: "Fair enough.",
    meaning: "まあそうだね。／それはわかる。",
    memo: "相手の意見を受け入れたり、軽く納得するときに使える。",
    example: "A: I just like the atmosphere. / B: Fair enough.",
  },
  {
    phrase: "Not really.",
    meaning: "あんまり。／そうでもない。",
    memo: "強く否定しすぎず、やわらかく返すときに使える。",
    example: "A: Do you know what that means? / B: Not really.",
  },
];