import type { Metadata } from "next";
import { HomeHero } from "@/components/home/home-hero";

export const metadata: Metadata = { title: "Inicio" };

export default function HomePage() {
  return <HomeHero />;
}
