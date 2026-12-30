// Module 4 practice catalog — answers are illustrative teaching examples, not live AI output.
export const studyMethods = [
  { name: "Feynman-Methode", subject: "Biologie", idea: "Du erklärst – die KI findet Lücken.", prompt: "Ich erkläre dir jetzt Osmose in meinen Worten. Spiel eine neugierige 10-Jährige: Stell Fragen, wo meine Erklärung unklar oder falsch ist. Verrate die Lösung nicht.", result: "„Du sagst, Wasser wandert – aber wohin genau, und warum nicht das Salz?“", tip: "Wer erklären kann, hat verstanden. Die KI prüft, nicht du liest." },
  { name: "Aktives Abrufen", subject: "Geschichte", idea: "Fragen beantworten statt Text lesen.", prompt: "Quizz mich zum Ersten Weltkrieg: immer nur eine Frage. Warte auf meine Antwort, bewerte sie kurz und stell die nächste – schwerer, wenn ich richtig liege.", result: "Frage 1: „Welches Ereignis 1914 gilt als Auslöser?“ … „Richtig! Nächste Frage wird schwieriger.“", tip: "„Eine Frage nach der anderen“ verhindert, dass alle Antworten sofort sichtbar sind." },
  { name: "Fehleranalyse", subject: "Mathe", idea: "Aus eigenen Fehlern lernen.", prompt: "Hier ist meine Rechnung mit falschem Ergebnis: [Foto/Text]. Zeig mir NICHT die Lösung. Sag mir nur, in welcher Zeile der erste Fehler steckt, und gib mir einen Hinweis.", result: "„Zeile 3: Beim Ausmultiplizieren fehlt ein Minus. Schau dir das Vorzeichen vor der Klammer an.“", tip: "Hinweis statt Lösung – so trainierst du für die Schularbeit, nicht die KI." },
  { name: "Verteiltes Lernen", subject: "Englisch", idea: "Kleine Portionen über mehrere Tage.", prompt: "Mein Vokabeltest ist in 6 Tagen, 60 Wörter. Teile sie in Tagesportionen à 15 Minuten auf und plane Wiederholungen an Tag 2, 4 und 6 ein. Als Tabelle.", result: "Tag 1: Wörter 1–15 · Tag 2: 16–30 + Wiederholung 1–15 · … · Tag 6: Gesamttest", tip: "Wiederholen mit Abstand bleibt länger im Kopf als Pauken am Vorabend." },
];
export const helpVsCheat = [
  { cheat: "„Schreib meine Hausübung über Klimawandel.“", learn: "„Gib mir 5 Leitfragen, mit denen ich meine Hausübung über Klimawandel selbst gliedere.“" },
  { cheat: "„Löse diese 10 Matheaufgaben.“", learn: "„Löse Aufgabe 1 Schritt für Schritt vor. Die restlichen mache ich – kontrolliere dann meine Ergebnisse.“" },
  { cheat: "„Fasse das Buch zusammen, ich lese es nicht.“", learn: "„Ich habe Kapitel 3 gelesen. Stell mir 5 Fragen, ob ich die Hauptfigur verstanden habe.“" },
];
export const studyHacks = [
  { title: "Foto der Tafel", text: "Tafelbild fotografieren → „Mach daraus eine saubere Zusammenfassung mit Überschriften.“" },
  { title: "Probeschularbeit", text: "„Erstelle eine Probeschularbeit wie von meiner Lehrerin: 45 Min., Themen [X], mit Punkteschlüssel.“" },
  { title: "Eselsbrücken", text: "„Erfinde 3 lustige Eselsbrücken für die Reihenfolge der Planeten.“" },
  { title: "Sprachpartner", text: "„Sprich mit mir nur Englisch über Fußball. Korrigiere meine Fehler am Ende jeder Antwort.“" },
  { title: "Erklärung in Stufen", text: "„Erkläre es zuerst in 1 Satz, dann in 5 Sätzen, dann ausführlich.“" },
  { title: "Prüfer-Modus", text: "„Du bist strenger Prüfer bei der Matura. Stell mir mündliche Fragen zu [Thema].“" },
];
