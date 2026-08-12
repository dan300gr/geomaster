"use client";

import { ArrowRight, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useLocalStorageValue } from "@/hooks/use-local-storage";
import { MODE_LABELS } from "@/lib/modes";
import { LAST_RESULT_KEY, parseLastResult } from "@/lib/storage";

function relativeTime(isoDate: string): string {
  const elapsed = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.max(0, Math.floor(elapsed / 60_000));
  if (minutes < 1) return "Ahora mismo";
  if (minutes < 60) return `Hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `Hace ${hours} ${hours === 1 ? "hora" : "horas"}`;
  const days = Math.floor(hours / 24);
  return `Hace ${days} ${days === 1 ? "día" : "días"}`;
}

export function LastResultCard() {
  const rawResult = useLocalStorageValue(LAST_RESULT_KEY);
  const result = useMemo(() => parseLastResult(rawResult), [rawResult]);
  if (!result) return null;

  return (
    <aside className="last-result-card" aria-label="Última partida">
      <div className="score-ring" style={{ "--score": `${result.percentage * 3.6}deg` } as React.CSSProperties}><span>{result.percentage}%</span></div>
      <div className="last-result-card__copy">
        <span className="eyebrow">Última partida</span>
        <strong>{MODE_LABELS[result.mode]}</strong>
        <span>{result.correctAnswers} / {result.totalQuestions} correctas · {relativeTime(result.completedAt)}</span>
      </div>
      <div className="last-result-card__actions">
        <Link href="/resultado" className="text-link">Ver resultado <ArrowRight size={16} /></Link>
        <Link href={`/jugar/${result.mode}?amount=${result.totalQuestions}`} className="text-link text-link--muted"><RotateCcw size={15} /> Jugar de nuevo</Link>
      </div>
    </aside>
  );
}
