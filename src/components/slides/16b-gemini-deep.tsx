import { Gem } from "lucide-react";
import { ToolDeepDive } from "./_tool-deep-dive";

export function GeminiDeepSlide() {
  return (
    <ToolDeepDive
      name="Gemini"
      vendor="Google"
      brandColor="#4285F4"
      Icon={Gem}
      facts={{
        data: "Web, YouTube, Google Books",
        size: "1 Million Wörter auf einmal",
        born: "Dezember 2023 — Googles Antwort",
        special: "Versteht Video, Audio & Bild",
      }}
      examples={[
        { title: "YouTube-Video zusammenfassen", prompt: "Hier ist ein 2-Stunden-Vortrag (Link). Gib mir die 10 wichtigsten Punkte mit Zeitmarken." },
        { title: "Eigene Mails durchsuchen", prompt: "@Gmail — Was hat mir Anna letzte Woche zum Projekt Phoenix geschrieben?" },
        { title: "Podcast aus deinen Notizen", prompt: "In NotebookLM: Lade 5 PDFs hoch und erstelle einen 10-Min-Podcast für die Autofahrt." },
      ]}
    />
  );
}
