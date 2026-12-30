import { Sparkles, Briefcase, BookOpen, Gem, Search } from "lucide-react";
import { ExerciseSlide } from "./_exercise";

export function ExerciseBewerbungSlide() {
  return (
    <ExerciseSlide
      number={1}
      tool="ChatGPT"
      vendor="OpenAI"
      brandColor="#10A37F"
      ToolIcon={Sparkles}
      title="Bewerbung schreiben"
      time="8 Minuten"
      goal="Vollständiges Bewerbungsschreiben für eine Stelle, die dich wirklich interessiert."
      prompt={`Du bist erfahrener HR-Manager.

Schreib mir ein Bewerbungsschreiben für:
[Stellentitel + Firma]

Über mich:
– Beruf: [dein Beruf]
– Erfahrung: [X Jahre]
– 3 Stärken: [...]
– Warum diese Stelle: [1 Satz]

Format: max. 250 Wörter, Sie-Form,
selbstbewusst, ein konkretes Beispiel,
ohne „Hiermit bewerbe ich mich".`}
      tip="Hänge deinen CV als PDF an: „Passe den Brief an meinen CV an."
    />
  );
}

export function ExerciseReferatSlide() {
  return (
    <ExerciseSlide
      number={2}
      tool="Claude"
      vendor="Anthropic"
      brandColor="#CC785C"
      ToolIcon={BookOpen}
      title="Referat & Präsentation planen"
      time="10 Minuten"
      goal="Plane ein 10-Minuten-Referat — komplett mit Struktur und Sprechtext."
      prompt={`Du bist Rhetorik-Coach.

Plane ein Referat:
Thema: [dein Thema]
Zielgruppe: [Mitschüler / Team]
Dauer: 10 Minuten

Liefere mir:
1. Einstieg (1 Frage + 1 Story)
2. 3 Hauptpunkte mit je 2 Beispielen
3. Abschluss mit Call-to-Action
4. 5 Folien-Titel
5. Mögliche Publikumsfragen + Antworten

Sprache: einfach, lebendig, „du"-Form.`}
      tip="Lade deine Notizen hoch — Claude erkennt Lücken und Wiederholungen."
    />
  );
}

export function ExerciseLernhilfeSlide() {
  return (
    <ExerciseSlide
      number={3}
      tool="Gemini / NotebookLM"
      vendor="Google"
      brandColor="#4285F4"
      ToolIcon={Gem}
      title="Eigene Lernhilfe erstellen"
      time="12 Minuten"
      goal="Mach aus deinem Skript eine persönliche Lernhilfe — Zusammenfassung, Karteikarten, Podcast."
      prompt={`1. In NotebookLM:
Lade dein Skript / Lehrbuch hoch (PDF, Word).

2. Frag nacheinander:
• „Fasse das Dokument in 10 Bullet Points zusammen."
• „Erstelle 15 Karteikarten — Frage vorne, Antwort hinten."
• „Mach eine Übungs-Prüfung mit 5 MC-Fragen."
• „Erkläre [Kapitel] wie einem 12-Jährigen."

3. Audio-Podcast:
Klick „Audio Overview" → 10-Minuten-Podcast
für die Zugfahrt.`}
      tip="Mehrere Quellen (Skript + Wikipedia + YouTube) zusammen hochladen."
    />
  );
}

export function ExerciseTechBriefSlide() {
  return (
    <ExerciseSlide
      number={4}
      tool="Copilot in Outlook"
      vendor="Microsoft"
      brandColor="#0078D4"
      ToolIcon={Briefcase}
      title="Technischen Brief / Mail formulieren"
      time="6 Minuten"
      goal="Verwandle eine schwierige technische Situation in einen klaren, höflichen Brief."
      prompt={`In Outlook → „Mit Copilot entwerfen":

Situation:
Server-Ausfall 2 Stunden wegen
[technischer Grund]. 3 Kunden betroffen.

Schreib Entschuldigungs-Mail an Hauptkunden:
– Ton: ehrlich, lösungsorientiert
– Ursache in 2 Sätzen, ohne Jargon
– 3 Massnahmen für die Zukunft
– Konkretes Entgegenkommen
– Max. 180 Wörter, Termin vorschlagen`}
      tip={`Danach: „Kürzer", „Freundlicher", „Förmlicher" — 3 Varianten in Sekunden.`}
    />
  );
}

export function ExerciseRechercheSlide() {
  return (
    <ExerciseSlide
      number={5}
      tool="Perplexity"
      vendor="Perplexity AI"
      brandColor="#20B8CD"
      ToolIcon={Search}
      title="Schulaufgabe recherchieren"
      time="8 Minuten"
      goal="Recherchiere ein aktuelles Thema mit verlässlichen Quellen — perfekt für Schule oder Präsi."
      prompt={`Modus „Academic" wählen.

Frage 1:
Aktuelle Fakten zu [dein Thema] in 2026?
Quellen aus den letzten 12 Monaten.

Frage 2:
3 wichtigste Studien — je 3 Sätze + Link.

Frage 3:
Was sagen Kritiker? 3 stärkste
Gegenargumente.

Antwort als „Page" speichern —
Quellenliste inklusive.`}
      tip="Quellen IMMER stichprobenartig öffnen — auch Perplexity zitiert manchmal schief."
    />
  );
}
