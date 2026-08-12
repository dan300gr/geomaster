"use client";

import { AlertCircle, CheckCircle2, Home, Play, RotateCcw, Shuffle } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { CountryFlag } from "@/components/ui/flag";
import { countryById } from "@/data/countries";
import { useLocalStorageValue, useMounted } from "@/hooks/use-local-storage";
import { MODE_LABELS } from "@/lib/modes";
import { LAST_RESULT_KEY, parseLastResult } from "@/lib/storage";

function displayAnswer(value: string | string[]): string {
  return Array.isArray(value) ? value.join(", ") : value || "Sin respuesta";
}

export function ResultView() {
  const mounted = useMounted();
  const rawResult = useLocalStorageValue(LAST_RESULT_KEY);
  const result = useMemo(() => parseLastResult(rawResult), [rawResult]);

  if (!mounted) return <section className="empty-state"><span className="skeleton-line" /><span className="skeleton-line skeleton-line--short" /></section>;

  if (!result) {
    return (
      <section className="empty-state">
        <span className="empty-state__icon"><AlertCircle size={28} /></span>
        <h1>Todavía no hay una partida guardada</h1>
        <p>Completa una ronda y aquí aparecerá su resultado.</p>
        <Link href="/jugar/mixed?amount=10" className="button button--primary"><Play size={18} fill="currentColor" /> Jugar ahora</Link>
      </section>
    );
  }

  const mistakes = result.answers.filter((answer) => !answer.isCorrect);
  return (
    <section className="result-shell">
      <div className="result-hero">
        <div className="result-badge"><CheckCircle2 size={18} /> Partida terminada</div>
        <div className="result-score-ring" style={{ "--score": `${result.percentage * 3.6}deg` } as React.CSSProperties}>
          <div><strong>{result.percentage}%</strong><span>correctas</span></div>
        </div>
        <h1>{result.correctAnswers} de {result.totalQuestions}</h1>
        <p>{MODE_LABELS[result.mode]} · {result.incorrectAnswers} {result.incorrectAnswers === 1 ? "respuesta incorrecta" : "respuestas incorrectas"}</p>
        <div className="result-actions">
          {mistakes.length > 0 && <Link href={`/jugar/${result.mode}?review=1`} className="button button--primary"><RotateCcw size={18} /> Repasar errores</Link>}
          <Link href={`/jugar/${result.mode}?amount=${result.totalQuestions}`} className="button button--secondary"><Play size={18} /> Jugar de nuevo</Link>
          <Link href="/modos" className="button button--secondary"><Shuffle size={18} /> Elegir otro modo</Link>
          <Link href="/" className="button button--ghost"><Home size={18} /> Inicio</Link>
        </div>
      </div>

      {mistakes.length > 0 ? (
        <div className="mistake-section">
          <div className="section-title"><span className="eyebrow">Aprende del error</span><h2>Respuestas para revisar</h2></div>
          <div className="mistake-list">
            {mistakes.map((answer, index) => {
              const country = countryById.get(answer.countryId);
              if (!country) return null;
              return (
                <article className="mistake-card" key={`${answer.countryId}-${answer.questionType}-${index}`}>
                  <div className="mistake-card__country"><CountryFlag iso2={country.iso2} label={country.name} /><div><strong>{country.name}</strong><span>{MODE_LABELS[answer.questionType]}</span></div></div>
                  <div className="answer-comparison"><div><span>Tu respuesta</span><strong className="text-error">{displayAnswer(answer.selectedAnswer)}</strong></div><div><span>Respuesta correcta</span><strong className="text-success">{displayAnswer(answer.correctAnswer)}</strong></div></div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="perfect-card"><span aria-hidden="true">★</span><div><strong>¡Ronda perfecta!</strong><p>No hay errores que repasar. Prueba otro modo para seguir entrenando.</p></div></div>
      )}
    </section>
  );
}
