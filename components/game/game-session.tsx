"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, Lightbulb, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CountryFlag } from "@/components/ui/flag";
import { countries, countryById } from "@/data/countries";
import { useLocalStorageValue, useMounted } from "@/hooks/use-local-storage";
import { buildGameResult, createReviewQuestions, isAnswerCorrect } from "@/lib/game-engine";
import { MODE_LABELS } from "@/lib/modes";
import { playFeedbackTone } from "@/lib/sound";
import { LAST_RESULT_KEY, parseLastResult, saveLastResult } from "@/lib/storage";
import type { GameAnswer, GameMode, GameQuestion } from "@/types/game";

function answerText(answer: string | string[]): string {
  return Array.isArray(answer) ? answer.join(", ") : answer;
}

function feedbackMessage(question: GameQuestion, correct: boolean): string {
  const country = countryById.get(question.countryId);
  const answer = answerText(question.correctAnswer);
  if (!country) return answer;
  if (!correct) {
    if (question.questionType === "cities") return `Las ciudades correctas son: ${answer}.`;
    if (question.questionType === "location") return `${country.name} se ubica en ${answer}.`;
    if (question.questionType === "flag") return `La bandera corresponde a ${answer}.`;
    return `La respuesta correcta es ${answer}.`;
  }
  if (question.questionType === "capital") return `${answer} es la capital de ${country.name}.`;
  if (question.questionType === "location") return `${country.name} está en ${answer}.`;
  if (question.questionType === "cities") return `Has identificado todas las ciudades de ${country.name}.`;
  return `Has identificado la bandera de ${country.name}.`;
}

export function GameSession({
  mode,
  initialQuestions,
  isReview,
}: {
  mode: GameMode;
  initialQuestions: GameQuestion[];
  isReview: boolean;
}) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const mounted = useMounted();
  const rawResult = useLocalStorageValue(LAST_RESULT_KEY);
  const reviewQuestions = useMemo(() => {
    const result = parseLastResult(rawResult);
    return result ? createReviewQuestions(result, countries) : [];
  }, [rawResult]);
  const questions = isReview ? reviewQuestions : initialQuestions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const [hint, setHint] = useState<string | null>(null);
  const [eliminated, setEliminated] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const question = questions[currentIndex];
  const country = question ? countryById.get(question.countryId) : undefined;
  const progress = questions.length ? ((currentIndex + 1) / questions.length) * 100 : 0;
  const canSubmit = question && (question.questionType === "cities"
    ? selected.length === question.requiredSelections
    : selected.length === 1);

  const chooseOption = useCallback((option: string) => {
    if (!question || submitting || option === eliminated) return;
    if (question.questionType !== "cities") {
      setSelected([option]);
      return;
    }
    setSelected((current) => {
      if (current.includes(option)) return current.filter((item) => item !== option);
      if (current.length >= question.requiredSelections) return current;
      return [...current, option];
    });
  }, [eliminated, question, submitting]);

  const showHint = useCallback(() => {
    if (!question || !country) return;
    if (question.questionType === "flag") {
      const wrongOption = question.options.find((option) => option !== question.correctAnswer && !selected.includes(option));
      if (wrongOption) setEliminated(wrongOption);
      setHint("He eliminado una opción incorrecta.");
      return;
    }
    if (question.questionType === "capital") setHint(`Empieza con “${country.capital.charAt(0)}”.`);
    if (question.questionType === "location") setHint(`Piensa en ${country.geographicLocation.split(" ")[0]}.`);
    if (question.questionType === "cities") {
      const correct = Array.isArray(question.correctAnswer) ? question.correctAnswer.find((city) => !selected.includes(city)) : undefined;
      if (correct) chooseOption(correct);
      setHint(correct ? `Una de ellas es ${correct}.` : "Ya has revelado una ciudad correcta.");
    }
  }, [chooseOption, country, question, selected]);

  const submitAnswer = useCallback(async () => {
    if (!question || !country || !canSubmit || submitting) return;
    setSubmitting(true);
    const chosen: string | string[] = question.questionType === "cities" ? selected : selected[0];
    const correct = isAnswerCorrect(chosen, question.correctAnswer);
    const answer: GameAnswer = {
      countryId: question.countryId,
      questionType: question.questionType,
      selectedAnswer: chosen,
      correctAnswer: question.correctAnswer,
      isCorrect: correct,
    };
    const nextAnswers = [...answers, answer];
    playFeedbackTone(correct);

    const Swal = (await import("sweetalert2")).default;
    await Swal.fire({
      icon: correct ? "success" : "error",
      title: correct ? "¡Correcto!" : "Incorrecto",
      text: correct
        ? feedbackMessage(question, true)
        : `Tu respuesta: ${answerText(chosen)}. ${feedbackMessage(question, false)}`,
      confirmButtonText: currentIndex === questions.length - 1 ? (isReview ? "Terminar repaso" : "Ver resultado") : (correct ? "Continuar" : "Entendido"),
      customClass: { popup: "geo-alert", confirmButton: correct ? "geo-alert__button geo-alert__button--success" : "geo-alert__button geo-alert__button--error" },
      buttonsStyling: false,
      allowOutsideClick: false,
      focusConfirm: true,
    });

    if (currentIndex === questions.length - 1) {
      if (!isReview) saveLastResult(buildGameResult(mode, nextAnswers));
      router.push("/resultado");
      return;
    }

    setAnswers(nextAnswers);
    setCurrentIndex((index) => index + 1);
    setSelected([]);
    setHint(null);
    setEliminated(null);
    setSubmitting(false);
  }, [answers, canSubmit, country, currentIndex, isReview, mode, question, questions.length, router, selected, submitting]);

  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
      const optionIndex = Number(event.key) - 1;
      if (question && optionIndex >= 0 && optionIndex < question.options.length) {
        event.preventDefault();
        chooseOption(question.options[optionIndex]);
      }
      if (event.key === "Enter" && canSubmit) {
        event.preventDefault();
        void submitAnswer();
      }
    }
    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, [canSubmit, chooseOption, question, submitAnswer]);

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  if (isReview && !mounted) {
    return <section className="empty-state"><LoaderCircle className="spin" size={28} /><h1>Preparando tu repaso…</h1></section>;
  }

  if (!question || !country) {
    return (
      <section className="empty-state">
        <span className="empty-state__icon">✓</span>
        <h1>{isReview ? "No hay errores para repasar" : "No hay países disponibles para este modo"}</h1>
        <p>{isReview ? "Tu última partida no tiene respuestas incorrectas." : "Vuelve a elegir un modo para empezar de nuevo."}</p>
        <Link href={isReview ? "/resultado" : "/modos"} className="button button--primary">{isReview ? "Ver resultado" : "Elegir modo"}</Link>
      </section>
    );
  }

  return (
    <section className="game-shell">
      <div className="game-topbar">
        <Link href="/modos" className="back-link"><ArrowLeft size={18} /> Salir</Link>
        <div className="game-progress-copy"><strong>{currentIndex + 1} / {questions.length}</strong><span>{isReview ? "Repaso de errores" : MODE_LABELS[mode]}</span></div>
      </div>
      <div className="progress-track" aria-label={`Pregunta ${currentIndex + 1} de ${questions.length}`}><span style={{ width: `${progress}%` }} /></div>

      <AnimatePresence mode="wait">
        <motion.article key={question.id} className="question-card" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.22 }}>
          <div className="question-card__head">
            <span className={`question-type question-type--${question.questionType}`}>{MODE_LABELS[question.questionType]}</span>
            {question.questionType === "cities" && <span className="selection-count">Selecciona {question.requiredSelections}</span>}
          </div>
          <div className="question-country">
            <CountryFlag iso2={country.iso2} label={country.name} large={question.questionType === "flag"} />
            {question.questionType !== "flag" && <h1>{country.name}</h1>}
          </div>
          <h2>{question.prompt}</h2>
          {question.questionType === "cities" && <p className="question-instruction">{selected.length} de {question.requiredSelections} seleccionadas</p>}

          <div className={`option-grid${question.questionType === "cities" ? " option-grid--chips" : ""}`} role={question.questionType === "cities" ? "group" : "radiogroup"} aria-label="Opciones de respuesta">
            {question.options.map((option, index) => {
              const isSelected = selectedSet.has(option);
              const isEliminated = eliminated === option;
              return (
                <button
                  key={option}
                  type="button"
                  className={`answer-option${isSelected ? " is-selected" : ""}${isEliminated ? " is-eliminated" : ""}`}
                  onClick={() => chooseOption(option)}
                  disabled={isEliminated || submitting}
                  role={question.questionType === "cities" ? undefined : "radio"}
                  aria-checked={question.questionType === "cities" ? undefined : isSelected}
                  aria-pressed={question.questionType === "cities" ? isSelected : undefined}
                >
                  <span className="answer-option__key">{index + 1}</span>
                  <span>{option}</span>
                  <span className="answer-option__indicator">{isSelected && <Check size={16} />}</span>
                </button>
              );
            })}
          </div>

          {hint && <p className="hint-message" role="status"><Lightbulb size={17} /> {hint}</p>}
          <div className="question-actions">
            <button type="button" className="button button--ghost" onClick={showHint} disabled={Boolean(hint) || submitting}><Lightbulb size={18} /> Pista</button>
            <button type="button" className="button button--primary" onClick={() => void submitAnswer()} disabled={!canSubmit || submitting}>
              {submitting ? <LoaderCircle className="spin" size={18} /> : <Check size={18} />}
              {question.questionType === "cities" ? "Comprobar respuesta" : "Comprobar"}
            </button>
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
