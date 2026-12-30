export type QuizQuestion = { q: string; options: [string, string, string]; correct: 0 | 1 | 2; explain: string };

export const quizQuestions: QuizQuestion[] = [
  { q: "Was beschreibt ein LLM am besten?", options: ["Ein Modell zur Verarbeitung und Erzeugung von Sprache.", "Eine vollständige Datenbank mit ausschließlich geprüften Fakten.", "Jede Art automatischer Software."], correct: 0, explain: "Ein LLM verarbeitet Sprache und erzeugt Text. Es ist kein garantiert richtiges Lexikon." },
  { q: "Warum können einseitige Trainingsdaten problematisch sein?", options: ["Weil die App dann grundsätzlich offline ist.", "Weil das Modell unpassende Muster oder Abkürzungen lernen kann.", "Weil größere Datenmengen immer schlechter sind."], correct: 1, explain: "Zusammensetzung und Qualität beeinflussen die Muster, die gelernt werden." },
  { q: "Was unterscheidet einen Agenten von einem reinen Textmodell?", options: ["Der Agent kennt immer die richtige Antwort.", "Der Agent braucht nie menschliche Prüfung.", "Er verbindet ein Modell mit Steuerung, Werkzeugen und mehreren Schritten."], correct: 2, explain: "Erlaubte Werkzeuge führen Handlungen aus; Steuerung organisiert den Ablauf." },
  { q: "Wie prüfst du eine von KI genannte Studie?", options: ["Titel, Autorenschaft und Aussage in der Originalquelle prüfen.", "Die KI fragen, ob sie ganz sicher ist; das genügt.", "Eine DOI sieht wissenschaftlich aus und genügt als Beleg."], correct: 0, explain: "Auch plausible Literaturangaben können falsch sein oder die Aussage nicht stützen." },
  { q: "Welcher Prompt ist für ein Quiz am klarsten?", options: ["Hilf mir irgendwie.", "Erstelle drei Fragen zur Fotosynthese für die 8. Schulstufe; Lösungen separat.", "Sei die beste KI."], correct: 1, explain: "Thema, Lernprodukt, Zielgruppe und Format sind konkret." },
  { q: "Warum bekommen zwei Personen beim gleichen Modell andere Antworten?", options: ["Die KI trainiert sich bei jeder Frage sofort auf diese Person neu.", "Die Antworten müssen immer verschieden sein.", "Verlauf, Vorgaben, Werkzeuge und Auswahlspielraum können sich unterscheiden."], correct: 2, explain: "Die letzte sichtbare Frage ist nicht der gesamte Kontext; Unterschiede sind nicht garantiert." },
  { q: "Welcher Auftrag unterstützt eigenes Lernen?", options: ["Schreib meine ganze Hausübung und ich lese sie nicht.", "Gib einen Hinweis, warte auf meinen Versuch und kontrolliere dann.", "Gib nur die Endergebnisse ohne Erklärung."], correct: 1, explain: "Hinweise und eigenes Antworten halten die Lernleistung bei dir." },
  { q: "Ist „Person A“ automatisch anonym?", options: ["Nein, wenn sie über Kontext oder Zusatzwissen erkennbar bleibt.", "Ja, sobald der Name ersetzt wurde.", "Ja, wenn die Angabe in einer Tabelle steht."], correct: 0, explain: "Ein Pseudonym kann weiter personenbezogen sein." },
  { q: "Was bedeutet „Nutzung fürs Modelltraining ausgeschaltet“?", options: ["Keine Daten werden jemals gespeichert.", "Alle fremden Daten dürfen nun eingegeben werden.", "Andere Speicherung oder Verarbeitung ist dadurch nicht automatisch ausgeschlossen."], correct: 2, explain: "Freigabe, Vertraulichkeit und Speicherbedingungen bleiben getrennt zu prüfen." },
  { q: "Was ist die Kernidee von Artikel 4 des EU AI Act?", options: ["Jede Privatperson braucht ein bestimmtes KI-Zertifikat.", "Anbieter und Betreiber sollen die einsatzbezogene KI-Kompetenz der von Art. 4 erfassten Personen durch geeignete Maßnahmen fördern.", "Ein fester Kursumfang gilt für jede Schule und jeden Betrieb."], correct: 1, explain: "Die Regel berücksichtigt Personal, Personen im Auftrag und den konkreten Einsatzkontext." },
];

/** answers[i] = chosen option index or null. Returns correct-answer count. */
export function scoreQuiz(answers: (number | null)[]): number {
  return quizQuestions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0);
}

export type QuizProgress = { answers: (number | null)[]; best: number; attempts: number };
export const QUIZ_STORAGE_KEY = "mojora-quiz-progress-v1";
export const emptyProgress = (): QuizProgress => ({ answers: quizQuestions.map(() => null), best: 0, attempts: 0 });

export function parseProgress(raw: string | null): QuizProgress {
  try {
    const p = JSON.parse(raw ?? "");
    if (!Array.isArray(p.answers) || p.answers.length !== quizQuestions.length) return emptyProgress();
    return {
      answers: p.answers.map((a: unknown) => (a === 0 || a === 1 || a === 2 ? a : null)),
      best: Math.min(quizQuestions.length, Math.max(0, Number(p.best) || 0)),
      attempts: Math.max(0, Number(p.attempts) || 0),
    };
  } catch { return emptyProgress(); }
}
