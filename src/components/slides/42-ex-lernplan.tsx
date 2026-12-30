import { CalendarRange } from "lucide-react";
import { ExerciseSlide } from "./_exercise";

export function ExerciseLernplanSlide() {
  return (
    <ExerciseSlide
      number={3}
      tool="Claude"
      vendor="Anthropic"
      brandColor="#CC785C"
      ToolIcon={CalendarRange}
      title="Lernplan bis zur Prüfung strukturieren"
      time="10 Minuten"
      goal="Lass dir einen realistischen Tag-für-Tag-Plan bauen, der wirklich zu deinem Alltag passt."
      prompt={`Du bist Lerncoach und kennst Schweizer Berufsschulen.

Ausgangslage:
– Prüfung: [Fach + Datum]
– Heute ist: [Datum]
– Stoff: [Themen, ca. Umfang]
– Zeit pro Tag: [z.B. 45 Min Mo–Fr, 2h am Wochenende]
– Schwächen: [2–3 Themen, die mir Mühe machen]

Bau mir einen Wochenplan:
1. Tagesziele (max. 2 pro Tag)
2. Mischung aus Lesen, Üben, Wiederholen
3. Schwierige Themen zuerst, leichte als Auflockerung
4. 1 Pufferwoche vor der Prüfung für Wiederholung
5. 2 komplette Probeprüfungen einplanen

Format: Tabelle Datum / Thema / Aktivität / Dauer.`}
      tip="Plan in Notion oder Google Calendar importieren: „Gib mir das als CSV mit Datum, Titel, Dauer.”"
    />
  );
}
