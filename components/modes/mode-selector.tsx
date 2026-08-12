"use client";

import { Building2, Flag, Globe2, MapPin, Shuffle, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { GAME_MODES, MODE_DESCRIPTIONS, MODE_LABELS } from "@/lib/modes";
import type { GameMode, QuestionAmount } from "@/types/game";

const icons: Record<GameMode, LucideIcon> = { flag: Flag, capital: Building2, location: MapPin, cities: Globe2, mixed: Shuffle };
const amounts: QuestionAmount[] = [10, 20, "all"];

export function ModeSelector() {
  const [amount, setAmount] = useState<QuestionAmount>(10);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mode-selector">
      <div className="amount-picker" role="group" aria-label="Cantidad de preguntas">
        <span>Preguntas</span>
        <div className="segmented-control">
          {amounts.map((value) => (
            <button key={value} type="button" className={amount === value ? "is-active" : ""} onClick={() => setAmount(value)} aria-pressed={amount === value}>
              {value === "all" ? "Todas" : value}
            </button>
          ))}
        </div>
      </div>
      <div className="mode-grid">
        {GAME_MODES.map((mode, index) => {
          const Icon = icons[mode];
          return (
            <motion.div key={mode} initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.055 }}>
              <Link href={`/jugar/${mode}?amount=${amount}`} className={`mode-card mode-card--${mode}`}>
                <span className="mode-card__icon"><Icon size={29} /></span>
                <span className="mode-card__number">0{index + 1}</span>
                <h2>{MODE_LABELS[mode]}</h2>
                <p>{MODE_DESCRIPTIONS[mode]}</p>
                <span className="mode-card__cta">Empezar <span aria-hidden="true">→</span></span>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
