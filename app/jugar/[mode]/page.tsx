import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameSession } from "@/components/game/game-session";
import { countries } from "@/data/countries";
import { createGameQuestions } from "@/lib/game-engine";
import { GAME_MODES, isGameMode, parseQuestionAmount } from "@/lib/modes";

export const metadata: Metadata = { title: "Partida" };

export function generateStaticParams() {
  return GAME_MODES.map((mode) => ({ mode }));
}

export default async function GamePage(props: PageProps<"/jugar/[mode]">) {
  const [{ mode }, searchParams] = await Promise.all([props.params, props.searchParams]);
  if (!isGameMode(mode)) notFound();
  const amountValue = Array.isArray(searchParams.amount) ? searchParams.amount[0] : searchParams.amount;
  const reviewValue = Array.isArray(searchParams.review) ? searchParams.review[0] : searchParams.review;
  const isReview = reviewValue === "1";
  const questions = isReview ? [] : createGameQuestions(mode, parseQuestionAmount(amountValue ?? null), countries);
  return <GameSession mode={mode} initialQuestions={questions} isReview={isReview} />;
}
