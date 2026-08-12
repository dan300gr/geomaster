import type { GameAnswer, GameMode, LastGameResult, LocalSettings, QuestionType } from "@/types/game";

export const LAST_RESULT_KEY = "geo-master:last-result:v1";
export const SETTINGS_KEY = "geo-master:settings:v1";
export const THEME_KEY = "geo-master:theme";
export const STORAGE_EVENT = "geo-master-storage";

function isStringAnswer(value: unknown): value is string | string[] {
  return typeof value === "string" || (Array.isArray(value) && value.every((item) => typeof item === "string"));
}

function isQuestionType(value: unknown): value is QuestionType {
  return value === "flag" || value === "capital" || value === "location" || value === "cities";
}

function isGameMode(value: unknown): value is GameMode {
  return isQuestionType(value) || value === "mixed";
}

function isGameAnswer(value: unknown): value is GameAnswer {
  if (!value || typeof value !== "object") return false;
  const answer = value as Partial<GameAnswer>;
  return typeof answer.countryId === "string"
    && isQuestionType(answer.questionType)
    && isStringAnswer(answer.selectedAnswer)
    && isStringAnswer(answer.correctAnswer)
    && typeof answer.isCorrect === "boolean";
}

export function isLastGameResult(value: unknown): value is LastGameResult {
  if (!value || typeof value !== "object") return false;
  const result = value as Partial<LastGameResult>;
  const totalsAreNumbers = typeof result.totalQuestions === "number"
    && typeof result.correctAnswers === "number"
    && typeof result.incorrectAnswers === "number";
  return result.version === 1
    && typeof result.id === "string"
    && typeof result.completedAt === "string"
    && !Number.isNaN(Date.parse(result.completedAt))
    && isGameMode(result.mode)
    && totalsAreNumbers
    && Number.isInteger(result.totalQuestions)
    && Number.isInteger(result.correctAnswers)
    && Number.isInteger(result.incorrectAnswers)
    && typeof result.percentage === "number"
    && result.percentage >= 0
    && result.percentage <= 100
    && Array.isArray(result.answers)
    && result.answers.every(isGameAnswer)
    && result.answers.length === result.totalQuestions
    && result.correctAnswers! + result.incorrectAnswers! === result.totalQuestions;
}

export function parseLastResult(raw: string | null): LastGameResult | null {
  try {
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isLastGameResult(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function readLastResult(storage: Storage = window.localStorage): LastGameResult | null {
  return parseLastResult(storage.getItem(LAST_RESULT_KEY));
}

export function saveLastResult(result: LastGameResult, storage: Storage = window.localStorage): void {
  storage.setItem(LAST_RESULT_KEY, JSON.stringify(result));
  if (typeof window !== "undefined" && storage === window.localStorage) window.dispatchEvent(new Event(STORAGE_EVENT));
}

export function deleteLastResult(storage: Storage = window.localStorage): void {
  storage.removeItem(LAST_RESULT_KEY);
  if (typeof window !== "undefined" && storage === window.localStorage) window.dispatchEvent(new Event(STORAGE_EVENT));
}

export function parseSettings(raw: string | null): LocalSettings {
  try {
    if (!raw) return { version: 1, soundEnabled: true };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { version: 1, soundEnabled: true };
    const settings = parsed as Partial<LocalSettings>;
    return settings.version === 1 && typeof settings.soundEnabled === "boolean"
      ? { version: 1, soundEnabled: settings.soundEnabled }
      : { version: 1, soundEnabled: true };
  } catch {
    return { version: 1, soundEnabled: true };
  }
}

export function readSettings(storage: Storage = window.localStorage): LocalSettings {
  return parseSettings(storage.getItem(SETTINGS_KEY));
}

export function saveSettings(settings: LocalSettings, storage: Storage = window.localStorage): void {
  storage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  if (typeof window !== "undefined" && storage === window.localStorage) window.dispatchEvent(new Event(STORAGE_EVENT));
}
