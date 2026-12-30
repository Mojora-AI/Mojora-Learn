import { Sparkles } from "lucide-react";
import { ToolDeepDive } from "./_tool-deep-dive";

export function ChatGPTDeepSlide() {
  return (
    <ToolDeepDive
      name="ChatGPT"
      vendor="OpenAI"
      brandColor="#10A37F"
      Icon={Sparkles}
      facts={{
        data: "Texte, Bücher, Code aus dem Web",
        size: "Über 1 Billion Parameter",
        born: "November 2022 — die KI-Revolution",
        special: "Der vielseitige Allrounder",
      }}
      examples={[
        { title: "E-Mail in 10 Sekunden", prompt: "Schreib eine höfliche Absage an einen Lieferanten — kurz, freundlich, deutsch." },
        { title: "PDF analysieren", prompt: "Lade einen Vertrag hoch: Fasse die 3 wichtigsten Risiken in einfachen Worten zusammen." },
        { title: "Bild erstellen", prompt: "Erstelle ein Logo für mein Café — minimalistisch, warme Farben, mit Kaffeebohne." },
      ]}
    />
  );
}
