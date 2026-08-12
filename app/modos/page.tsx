import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { ModeSelector } from "@/components/modes/mode-selector";

export const metadata: Metadata = { title: "Modos de juego" };

export default function ModesPage() {
  return (
    <section className="page-shell page-shell--wide">
      <PageHeading eyebrow="Elige tu reto" title="¿Qué quieres dominar hoy?" description="Selecciona un modo, decide la duración y empieza. Cada partida usa países distintos siempre que sea posible." />
      <ModeSelector />
    </section>
  );
}
