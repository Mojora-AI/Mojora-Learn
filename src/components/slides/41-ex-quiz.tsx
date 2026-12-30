import { HelpCircle } from "lucide-react";
import { ExerciseSlide } from "./_exercise";

export function ExerciseQuizSlide() {
  return (
    <ExerciseSlide
      number={2}
      tool="ChatGPT"
      vendor="OpenAI"
      brandColor="#10A37F"
      ToolIcon={HelpCircle}
      title="Quizfragen automatisch generieren"
      time="8 Minuten"
      goal="Mach aus deinem Lernstoff ein vollständiges Prüfungs-Quiz — mit Lösungen und Erklärungen."
      prompt={`Du bist Prüfungs-Coach für [dein Fach].

Hier ist mein Lernstoff:
[Text einfügen, PDF anhängen oder Kapitel beschreiben]

Erstell mir ein Quiz mit:
– 5 Multiple-Choice-Fragen (4 Antworten, nur 1 richtig)
– 3 Wahr/Falsch-Fragen
– 2 offene Fragen mit Musterlösung
– Schwierigkeit: gemischt (einfach, mittel, schwer)

Für jede Frage:
1. Die richtige Antwort
2. Warum die anderen falsch sind
3. Auf welcher Seite/in welchem Kapitel ich nachlesen kann`}
      tip="Nach 2 Durchgängen sagen: „Frag mich nur noch die, die ich falsch hatte.” — perfektes Spaced-Learning."
    />
  );
}
