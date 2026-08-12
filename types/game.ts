export type Country = {
  id: string;
  name: string;
  iso2: string;
  capital: string;
  geographicLocation: string;
  majorCities: string[];
};

export type GameMode = "flag" | "capital" | "location" | "cities" | "mixed";

export type QuestionType = Exclude<GameMode, "mixed">;

export type QuestionAmount = 10 | 20 | "all";

export type GameQuestion = {
  id: string;
  countryId: string;
  questionType: QuestionType;
  prompt: string;
  options: string[];
  correctAnswer: string | string[];
  requiredSelections: number;
};

export type GameAnswer = {
  countryId: string;
  questionType: QuestionType;
  selectedAnswer: string | string[];
  correctAnswer: string | string[];
  isCorrect: boolean;
};

export type LastGameResult = {
  version: 1;
  id: string;
  completedAt: string;
  mode: GameMode;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  percentage: number;
  answers: GameAnswer[];
};

export type LocalSettings = {
  version: 1;
  soundEnabled: boolean;
};
