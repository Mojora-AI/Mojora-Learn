import { BookOpen } from "lucide-react";
import { ToolDeepDive } from "./_tool-deep-dive";

export function ClaudeDeepSlide() {
  return (
    <ToolDeepDive
      name="Claude"
      vendor="Anthropic"
      brandColor="#CC785C"
      Icon={BookOpen}
      facts={{
        data: "Bücher, Studien, sauber gefiltert",
        size: "200'000 Wörter Gedächtnis",
        born: "2023 — von Ex-OpenAI-Forschern",
        special: "Schreibt am natürlichsten",
      }}
      examples={[
        { title: "Ganzes Buch analysieren", prompt: "Hier ist ein 300-Seiten-PDF. Erkläre mir die Kernthese in 5 Sätzen — wie für einen Freund." },
        { title: "Im eigenen Stil schreiben", prompt: "Hier sind 3 meiner alten Texte. Schreib einen neuen Blogartikel über X im gleichen Ton." },
        { title: "App in 2 Minuten bauen", prompt: "Bau mir einen einfachen Spesen-Rechner — Eingabe von Beträgen, automatische MwSt-Berechnung." },
      ]}
    />
  );
}
