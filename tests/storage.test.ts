import { beforeEach, describe, expect, it } from "vitest";
import { buildGameResult } from "@/lib/game-engine";
import { LAST_RESULT_KEY, readLastResult, saveLastResult } from "@/lib/storage";

describe("almacenamiento del último resultado", () => {
  beforeEach(() => localStorage.clear());

  const answer = {
    countryId: "fr",
    questionType: "capital" as const,
    selectedAnswer: "París",
    correctAnswer: "París",
    isCorrect: true,
  };

  it("guarda y lee un resultado válido", () => {
    const result = buildGameResult("capital", [answer]);
    saveLastResult(result);
    expect(readLastResult()).toEqual(result);
  });

  it("sobrescribe el resultado anterior", () => {
    saveLastResult(buildGameResult("capital", [answer], new Date("2026-01-01")));
    const latest = buildGameResult("mixed", [answer], new Date("2026-02-01"));
    saveLastResult(latest);
    expect(readLastResult()?.id).toBe(latest.id);
  });

  it("ignora JSON corrupto", () => {
    localStorage.setItem(LAST_RESULT_KEY, "{esto no es json");
    expect(readLastResult()).toBeNull();
  });
});
