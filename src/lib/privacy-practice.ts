// Browser-safe teaching catalog for Module 5 (DSGVO & EU AI Act). Legal summaries are simplified for classroom use, not legal advice.

export const whyGdpr = [
  { title: "Daten bleiben", text: "Was einmal online ist, lässt sich kaum zurückholen – Screenshots, Kopien, Backups.", example: "Ein peinliches Foto aus der 2. Klasse taucht Jahre später bei einer Bewerbung auf." },
  { title: "Profile entstehen", text: "Viele kleine Daten ergeben zusammen ein genaues Bild von dir: Wohnort, Gewohnheiten, Gesundheit.", example: "Standort + Einkäufe + Suchanfragen verraten oft mehr als dein Tagebuch." },
  { title: "Datenlecks passieren", text: "Auch große Firmen werden gehackt. Je weniger gespeichert ist, desto weniger kann verloren gehen.", example: "Geleakte Passwörter werden automatisch bei anderen Diensten ausprobiert." },
  { title: "Du hast Rechte", text: "Die DSGVO gibt dir Rechte auf Auskunft, Berichtigung, Löschung und Widerspruch – auch gegenüber KI-Anbietern.", example: "Mit einer Auskunftsanfrage erfährst du, welche Daten ein Dienst über dich speichert." },
  { title: "Strafen wirken", text: "Verstöße können Unternehmen bis zu 20 Mio. € oder 4 % des weltweiten Jahresumsatzes kosten.", example: "Datenschutzbehörden haben schon Millionenstrafen gegen große Tech-Firmen verhängt." },
];

export type DataClass = "normal" | "sensibel" | "unbedenklich";
export const dataItems: { label: string; cls: DataClass; why: string }[] = [
  { label: "Name + Klasse", cls: "normal", why: "Personenbezogen (Art. 4 DSGVO): eine Person ist identifizierbar." },
  { label: "Gesundheit / Diagnose", cls: "sensibel", why: "Besondere Kategorie (Art. 9 DSGVO) – besonders geschützt." },
  { label: "Handynummer", cls: "normal", why: "Personenbezogen: führt direkt zu einer Person." },
  { label: "Religion", cls: "sensibel", why: "Besondere Kategorie (Art. 9) – Diskriminierungsgefahr." },
  { label: "Durchschnittstemperatur Wien", cls: "unbedenklich", why: "Kein Personenbezug – frei verwendbar." },
  { label: "Foto mit Gesicht", cls: "normal", why: "Personenbezogen; als biometrische Erkennung sogar Art. 9." },
  { label: "Sexuelle Orientierung", cls: "sensibel", why: "Besondere Kategorie (Art. 9)." },
  { label: "IP-Adresse", cls: "normal", why: "Kann laut EuGH personenbezogen sein, wenn zuordenbar." },
  { label: "Politische Meinung", cls: "sensibel", why: "Besondere Kategorie (Art. 9)." },
  { label: "„Schüler A hat Note 3“", cls: "unbedenklich", why: "Ausreichend anonymisiert, solange niemand zurückschließen kann." },
];

export const scenarios = [
  { situation: "Du lädst das Klassenfoto in eine KI, um alle Gesichter lustig zu verändern.", ok: false, answer: "Riskant: Fotos anderer Personen nicht ohne geeignete Erlaubnis hochladen. Gesichter sind personenbezogen." },
  { situation: "Du lässt dir mit Beispieldaten „Person A, B, C“ eine Tabelle erklären.", ok: true, answer: "Gut: anonymisierte Platzhalter – kein Personenbezug." },
  { situation: "Du kopierst den Arztbrief deiner Oma in ChatGPT, um ihn zu verstehen.", ok: false, answer: "Riskant: Gesundheitsdaten (Art. 9) einer Dritten. Besser: keine fremden Gesundheitsdokumente in öffentliche KI-Dienste eingeben; bei Fragen eine medizinische Fachperson kontaktieren." },
  { situation: "Du fragst die KI, wie du bei einem Dienst deine Daten löschen lassen kannst.", ok: true, answer: "Gut: du nutzt dein Recht auf Löschung (Art. 17 DSGVO)." },
  { situation: "Im Praktikum fügst du eine Kundenliste in ein Gratis-KI-Tool ein.", ok: false, answer: "Riskant: Firmendaten + Kundendaten. Nur freigegebene Firmen-Tools verwenden und vorher fragen." },
  { situation: "Du stellst in den Einstellungen ab, dass deine Chats fürs Training genutzt werden.", ok: true, answer: "Gut: Datensparsamkeit – viele Anbieter bieten diese Option an (Namen der Einstellung unterscheiden sich)." },
];

export const gdprRules = [
  { art: "Art. 4", title: "Begriffe", text: "Personenbezogen = alles, womit man eine Person erkennen kann." },
  { art: "Art. 5", title: "Grundsätze", text: "Zweckbindung, Datenminimierung, Speicherbegrenzung, Sicherheit." },
  { art: "Art. 9", title: "Sensible Daten", text: "Gesundheit, Religion, Herkunft, Biometrie … nur in Ausnahmen." },
  { art: "Art. 8 + §4 DSG", title: "Alter in Österreich", text: "Die österreichische Altersgrenze für die datenschutzrechtliche Einwilligung in bestimmte direkt angebotene Online-Dienste liegt bei 14 Jahren. Anbieter- und Schulregeln können zusätzliche Grenzen setzen." },
  { art: "Art. 15–21", title: "Deine Rechte", text: "Auskunft, Berichtigung, Löschung, Datenübertragung, Widerspruch." },
];

export const aiActTimeline = [
  { date: "1. Aug 2024", title: "In Kraft", text: "Der EU AI Act (Verordnung 2024/1689) tritt in Kraft." },
  { date: "2. Feb 2025", title: "Art. 4 + Art. 5", text: "KI-Kompetenzpflicht und Verbote (z. B. Social Scoring, Emotionserkennung in Schule & Job) gelten." },
  { date: "2. Aug 2025", title: "Große KI-Modelle", text: "Pflichten für Anbieter von General-Purpose-Modellen (z. B. GPT, Gemini, Claude)." },
  { date: "2. Aug 2026", title: "Großteil der Regeln", text: "Ursprünglicher Geltungszeitpunkt zahlreicher Regeln. VO (EU) 2026/1744 verschiebt bestimmte Hochrisikoanforderungen auf 2.12.2027 (Anhang III) bzw. 2.8.2028 (Anhang I)." },
];

export const article4Points = [
  { q: "Was steht drin?", a: "Anbieter und Betreiber müssen Maßnahmen ergreifen, die die KI-Kompetenz ihrer Mitarbeitenden und weiterer in ihrem Auftrag tätiger Personen fördern. Der Einsatzkontext zählt." },
  { q: "Wen betrifft es?", a: "Anbieter und Betreiber von KI-Systemen, im Rahmen des geltenden Art. 4. Private Nutzung allein begründet keine pauschale Zertifikatspflicht." },
  { q: "Was heißt KI-Kompetenz?", a: "Wissen, wie KI funktioniert, wo Chancen und Risiken liegen, und wie man Ergebnisse kritisch prüft." },
  { q: "Warum für dich wichtig?", a: "Im Praktikum, in der Lehre oder im Job wird KI-Kompetenz erwartet – diese Schulung ist genau so ein Baustein." },
];
