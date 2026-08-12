import type { Metadata } from "next";
import { PageHeading } from "@/components/layout/page-heading";
import { SettingsPanel } from "@/components/settings/settings-panel";

export const metadata: Metadata = { title: "Configuración" };

export default function SettingsPage() {
  return (
    <section className="page-shell">
      <PageHeading eyebrow="Tu experiencia" title="Configuración" description="Ajustes simples que se guardan únicamente en este dispositivo." />
      <SettingsPanel />
    </section>
  );
}
