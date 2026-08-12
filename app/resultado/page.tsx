import type { Metadata } from "next";
import { ResultView } from "@/components/result/result-view";

export const metadata: Metadata = { title: "Último resultado" };

export default function ResultPage() {
  return <ResultView />;
}
