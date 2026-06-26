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
    question: "What is already in danger for YOSHI?",
    choices: [
      { label: "A", text: "His wallet" },
      { label: "B", text: "His sleep schedule" },
      { label: "C", text: "His phone battery" },
      { label: "D", text: "His homework" },
    ],
    answer: "B",
  },
  {
    questionNumber: 2,
    question: "Why does TAKA say, “It sounds smart”?",
    choices: [
      {
        label: "A",
        text: "Because he really understands soccer tactics",
      },
      {
        label: "B",
        text: "Because he wants to sound like he knows soccer",
      },
      {
        label: "C",
        text: "Because he is a professional coach",
      },
      {
        label: "D",
        text: "Because he does not like soccer",
      },
    ],
    answer: "B",
  },
];