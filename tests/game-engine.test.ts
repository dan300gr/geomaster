import { describe, expect, it } from "vitest";
import { countries } from "@/data/countries";
import {
  buildGameResult,
  calculateScore,
  createGameQuestions,
  createQuestion,
  isAnswerCorrect,
  shuffle,
} from "@/lib/game-engine";

const fixedRandom = () => 0.42;

describe("motor de preguntas", () => {
  it.each(["flag", "capital", "location", "cities"] as const)("genera el modo %s con respuesta correcta", (mode) => {
    const question = createQuestion(countries[34], mode, countries, fixedRandom);
    const correct = Array.isArray(question.correctAnswer) ? question.correctAnswer : [question.correctAnswer];
    expect(correct.every((answer) => question.options.includes(answer))).toBe(true);
    expect(new Set(question.options).size).toBe(question.options.length);
  });

  it("genera modo mixto sin repetir países", () => {
    const questions = createGameQuestions("mixed", 10, countries, fixedRandom);
    expect(questions).toHaveLength(10);
    expect(new Set(questions.map((question) => question.countryId)).size).toBe(10);
  });

  it("baraja sin perder elementos", () => {
    expect(shuffle([1, 2, 3, 4], fixedRandom).sort()).toEqual([1, 2, 3, 4]);
  });

  it("valida respuestas simples y múltiples sin depender del orden", () => {
    expect(isAnswerCorrect("París", "París")).toBe(true);
    expect(isAnswerCorrect(["Lyon", "París"], ["París", "Lyon"])).toBe(true);
    expect(isAnswerCorrect(["Lyon"], ["París", "Lyon"])).toBe(false);
  });
});

describe("puntuación", () => {
  const answers = [
    { countryId: "fr", questionType: "capital" as const, selectedAnswer: "París", correctAnswer: "París", isCorrect: true },
    { countryId: "de", questionType: "capital" as const, selectedAnswer: "Viena", correctAnswer: "Berlín", isCorrect: false },
  ];

  it("calcula aciertos, errores y porcentaje", () => {
    expect(calculateScore(answers)).toEqual({ correct: 1, incorrect: 1, percentage: 50 });
  });

  it("construye el resultado final", () => {
    const result = buildGameResult("capital", answers, new Date("2026-01-01T00:00:00.000Z"));
    expect(result.totalQuestions).toBe(2);
    expect(result.percentage).toBe(50);
  });
});
