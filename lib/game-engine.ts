import type {
  Country,
  GameAnswer,
  GameMode,
  GameQuestion,
  LastGameResult,
  QuestionAmount,
  QuestionType,
} from "@/types/game";

export type RandomSource = () => number;

export const questionTypes: QuestionType[] = ["flag", "capital", "location", "cities"];

export function shuffle<T>(values: readonly T[], random: RandomSource = Math.random): T[] {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

function getSingleChoiceOptions(correct: string, pool: string[], random: RandomSource): string[] {
  const distractors = shuffle(unique(pool.filter((value) => value !== correct)), random).slice(0, 3);
  if (distractors.length < 3) throw new Error("No hay suficientes distractores únicos.");
  return shuffle([correct, ...distractors], random);
}

export function createQuestion(
  country: Country,
  questionType: QuestionType,
  allCountries: Country[],
  random: RandomSource = Math.random,
): GameQuestion {
  const id = `${country.id}-${questionType}-${Math.floor(random() * 1_000_000)}`;

  if (questionType === "flag") {
    return {
      id,
      countryId: country.id,
      questionType,
      prompt: "¿De qué país es esta bandera?",
      options: getSingleChoiceOptions(country.name, allCountries.map((item) => item.name), random),
      correctAnswer: country.name,
      requiredSelections: 1,
    };
  }

  if (questionType === "capital") {
    return {
      id,
      countryId: country.id,
      questionType,
      prompt: "¿Cuál es su capital?",
      options: getSingleChoiceOptions(country.capital, allCountries.map((item) => item.capital), random),
      correctAnswer: country.capital,
      requiredSelections: 1,
    };
  }

  if (questionType === "location") {
    return {
      id,
      countryId: country.id,
      questionType,
      prompt: "¿En qué región se encuentra este país?",
      options: getSingleChoiceOptions(
        country.geographicLocation,
        allCountries.map((item) => item.geographicLocation),
        random,
      ),
      correctAnswer: country.geographicLocation,
      requiredSelections: 1,
    };
  }

  const correctCities = [...country.majorCities];
  const distractorPool = unique(
    allCountries
      .filter((item) => item.id !== country.id)
      .flatMap((item) => item.majorCities)
      .filter((city) => !correctCities.includes(city)),
  );
  const optionCount = Math.min(8, Math.max(6, correctCities.length + 3));
  const distractors = shuffle(distractorPool, random).slice(0, optionCount - correctCities.length);

  return {
    id,
    countryId: country.id,
    questionType,
    prompt: `Selecciona las ciudades principales de ${country.name}.`,
    options: shuffle([...correctCities, ...distractors], random),
    correctAnswer: correctCities,
    requiredSelections: correctCities.length,
  };
}

export function getQuestionCount(amount: QuestionAmount, available: number): number {
  return amount === "all" ? available : Math.min(amount, available);
}

export function createGameQuestions(
  mode: GameMode,
  amount: QuestionAmount,
  allCountries: Country[],
  random: RandomSource = Math.random,
): GameQuestion[] {
  if (allCountries.length === 0) return [];
  const selectedCountries = shuffle(allCountries, random).slice(0, getQuestionCount(amount, allCountries.length));

  return selectedCountries.map((country) => {
    const type = mode === "mixed"
      ? questionTypes[Math.floor(random() * questionTypes.length)]
      : mode;
    return createQuestion(country, type, allCountries, random);
  });
}

function normalizeAnswers(answer: string | string[]): string[] {
  return (Array.isArray(answer) ? answer : [answer]).map((value) => value.trim()).sort((a, b) => a.localeCompare(b, "es"));
}

export function isAnswerCorrect(selected: string | string[], correct: string | string[]): boolean {
  const selectedValues = normalizeAnswers(selected);
  const correctValues = normalizeAnswers(correct);
  return selectedValues.length === correctValues.length && selectedValues.every((value, index) => value === correctValues[index]);
}

export function calculateScore(answers: GameAnswer[]): { correct: number; incorrect: number; percentage: number } {
  const correct = answers.filter((answer) => answer.isCorrect).length;
  const incorrect = answers.length - correct;
  const percentage = answers.length === 0 ? 0 : Math.round((correct / answers.length) * 100);
  return { correct, incorrect, percentage };
}

export function buildGameResult(mode: GameMode, answers: GameAnswer[], completedAt = new Date()): LastGameResult {
  const score = calculateScore(answers);
  return {
    version: 1,
    id: globalThis.crypto?.randomUUID?.() ?? `${completedAt.getTime()}-${Math.random().toString(16).slice(2)}`,
    completedAt: completedAt.toISOString(),
    mode,
    totalQuestions: answers.length,
    correctAnswers: score.correct,
    incorrectAnswers: score.incorrect,
    percentage: score.percentage,
    answers,
  };
}

export function createReviewQuestions(
  result: LastGameResult,
  allCountries: Country[],
  random: RandomSource = Math.random,
): GameQuestion[] {
  return result.answers
    .filter((answer) => !answer.isCorrect)
    .map((answer) => allCountries.find((country) => country.id === answer.countryId))
    .filter((country): country is Country => Boolean(country))
    .map((country, index) => {
      const answer = result.answers.filter((item) => !item.isCorrect)[index];
      return createQuestion(country, answer.questionType, allCountries, random);
    });
}
