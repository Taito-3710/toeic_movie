export type QuizChoice = {
  label: "A" | "B" | "C" | "D";
  text: string;
};

export type QuizData = {
  questionNumber: number;
  question: string;
  choices: QuizChoice[];
  answer: "A" | "B" | "C" | "D";
};

export const quizData: QuizData[] = [
  {
    questionNumber: 1,
    question: "What is getting a lot of attention in Japan?",
    choices: [
      { label: "A", 
        text: "The Bank of Japan’s policy decisions." },
      { label: "B", 
        text: "The cost of traveling abroad." },
      { label: "C", 
        text: "The results of a company survey." },
      { label: "D", 
        text: "The price of imported food." },
    ],
    answer: "A",
  },
  {
    questionNumber: 2,
    question: "What can higher interest rates affect?",
    choices: [
      {
        label: "A",
        text: "Public transportation and school schedules.",
      },
      {
        label: "B",
        text: "Loans, savings, and business costs.",
      },
      {
        label: "C",
        text: "Weather forecasts and energy use.",
      },
      {
        label: "D",
        text: "Sports events and ticket prices.",
      },
    ],
    answer: "B",
  },
];

