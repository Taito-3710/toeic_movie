export type TopicData = {
  title: string;
  body: string;
  durationInFrames: number;
};

export const topicData: TopicData = {
  title: "今日の話題",
  body:
        "Recently, Japan’s interest rates have become an important economic topic.\n" +
        "The Bank of Japan’s policy decisions are getting a lot of attention\n" +
        "Some people are worried about inflation, while others are concerned about the economy.\n" +
        "Higher interest rates can affect loans, savings, and business costs.\n" +
        "This is why money news can be closely connected to our daily lives.",
        durationInFrames: 240,
};