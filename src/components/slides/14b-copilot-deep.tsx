import { Briefcase } from "lucide-react";
import { ToolDeepDive } from "./_tool-deep-dive";

export function CopilotDeepSlide() {
  return (
    <ToolDeepDive
      name="Microsoft Copilot"
      vendor="Microsoft"
      brandColor="#0078D4"
      Icon={Briefcase}
      facts={{
        data: "OpenAI-Modelle + deine Office-Daten",
        size: "Nutzt GPT-4/5 unter der Haube",
        born: "Februar 2023 — als Bing Chat",
        special: "Lebt in Word, Excel & Outlook",
      }}
      examples={[
        { title: "Lange Mail-Kette verstehen", prompt: "In Outlook auf „Zusammenfassen“ klicken: Was wurde entschieden? Wer macht was bis wann?" },
        { title: "Excel ohne Formeln", prompt: "Markiere alle Umsätze unter 5'000 rot und zeig mir den Trend pro Monat als Diagramm." },
        { title: "Meeting verpasst?", prompt: "In Teams: Fasse das Meeting in 5 Punkten zusammen und liste meine Aufgaben auf." },
      ]}
    />
  );
}
