import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { StudyMap } from "@/components/study/study-map";

export const metadata: Metadata = { title: "Mapa de estudio" };

export default function StudyPage() {
  return (
    <section className="page-shell page-shell--map">
      <PageHeading eyebrow="Modo estudio" title="Explora el mundo" description="Busca, toca o selecciona un país para repasar su capital, región y ciudades principales." />
      <StudyMap />
    </section>
  );
}
