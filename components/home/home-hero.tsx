"use client";

import { motion, useReducedMotion } from "motion/react";
import { BookOpen, Play, Settings2, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LastResultCard } from "@/components/home/last-result-card";

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="home-hero">
      <div className="home-hero__glow" aria-hidden="true" />
      <motion.div className="hero-planet" initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: -24 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.55, ease: "easeOut" }}>
        <motion.div animate={reduceMotion ? undefined : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
          <Image src="/brand/hero-globe.svg" width={560} height={560} alt="Globo terráqueo azul y turquesa" priority />
        </motion.div>
      </motion.div>
      <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 }}>
        <div className="hero-kicker"><Sparkles size={16} /> 52 países para dominar</div>
        <h1>GEO MASTER<span aria-hidden="true">★</span></h1>
        <p className="hero-tagline">Aprende jugando. Domina los países.</p>
        <p className="hero-description">Pon a prueba banderas, capitales, regiones y ciudades en sesiones rápidas con respuesta inmediata.</p>
        <div className="hero-actions">
          <Link href="/jugar/mixed?amount=10" className="button button--primary button--large"><Play fill="currentColor" size={19} /> Jugar</Link>
          <Link href="/modos" className="button button--secondary"><Settings2 size={19} /> Elegir modo</Link>
          <Link href="/estudio" className="button button--secondary"><BookOpen size={19} /> Explorar el mapa</Link>
        </div>
        <LastResultCard />
      </motion.div>
    </section>
  );
}
