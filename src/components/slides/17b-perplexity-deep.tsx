import { Search } from "lucide-react";
import { ToolDeepDive } from "./_tool-deep-dive";

export function PerplexityDeepSlide() {
  return (
    <ToolDeepDive
      name="Perplexity"
      vendor="Perplexity AI"
      brandColor="#20B8CD"
      Icon={Search}
      facts={{
        data: "Live aus dem Web — immer aktuell",
        size: "Kombiniert GPT, Claude & Gemini",
        born: "2022 — von Ex-OpenAI-Forschern",
        special: "Jede Antwort mit Quellenangabe",
      }}
      examples={[
        { title: "Markt-Recherche", prompt: "Wer sind die 5 grössten Anbieter für CRM-Software in der Schweiz 2026? Mit Preisen." },
        { title: "Vergleich mit Quellen", prompt: "Akademischer Fokus: Was sagt die aktuelle Forschung zu Intervallfasten? Mit Studien-Links." },
        { title: "Schnelle Fakten-Checks", prompt: "Stimmt es, dass die SNB den Leitzins gestern gesenkt hat? Quelle bitte." },
      ]}
    />
  );
}
