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
    question: "What does YOSHI want to see at the summer festival?",
    choices: [
      { label: "A", text: "The fireworks" },
      { label: "B", text: "The traditional games" },
      { label: "C", text: "The food stalls" },
      { label: "D", text: "The music show" },
    ],
    answer: "A",
  },
  {
    questionNumber: 2,
    question: "Why does TAKA want to get there early?",
    choices: [
      {
        label: "A",
        text: "To buy yakisoba first",},
      {
        label: "B",
        text: "To avoid the rain",
      },
      {
        label: "C",
        text: "To find a good spot for the fireworks",
      },
      {
        label: "D",
        text: "To meet his friend at the station",
      },
    ],
    answer: "C"
  },
];