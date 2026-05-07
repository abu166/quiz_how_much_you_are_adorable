export type QuizStep = 'start' | 'question' | 'analysis' | 'result';

export type AnswerOption = {
  id: string;
  label: string;
};

export type Question = {
  id: number;
  prompt: string;
  answers: AnswerOption[];
};
