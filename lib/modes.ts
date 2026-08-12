import type { GameMode, QuestionAmount } from "@/types/game";

export const MODE_LABELS: Record<GameMode, string> = {
  flag: "Bandera",
  capital: "Capital",
  location: "Ubicación geográfica",
  cities: "Ciudades principales",
  mixed: "Modo mixto",
};

export const MODE_DESCRIPTIONS: Record<GameMode, string> = {
  flag: "Adivina el país por su bandera.",
  capital: "Adivina la capital del país.",
  location: "Identifica la región geográfica del país.",
  cities: "Identifica las principales ciudades del país.",
  mixed: "Combina todos los tipos de preguntas.",
};

export const GAME_MODES = Object.keys(MODE_LABELS) as GameMode[];

export function isGameMode(value: string): value is GameMode {
  return GAME_MODES.includes(value as GameMode);
}

export function parseQuestionAmount(value: string | null): QuestionAmount {
  if (value === "20") return 20;
  if (value === "all") return "all";
  return 10;
}

export function formatQuestionAmount(value: QuestionAmount): string {
  return value === "all" ? "Todas" : String(value);
}
