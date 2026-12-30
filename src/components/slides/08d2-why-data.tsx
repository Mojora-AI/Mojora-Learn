import { KidStepsSlide, type KidStep } from "@/components/slides/_kid-steps";

const whySteps: KidStep[] = [
  {
    emoji: "🫥",
    title: "Am Anfang weiß die KI nichts",
    text: "Eine neue KI ist wie ein Saal voller Schalter, die alle auf Zufall stehen. Sie hat keine Regeln, kein Buch, kein Gehirn — nur Zahlen. Ohne Beispiele rät sie einfach wild herum.",
    visual: ["🎯 Zufall", "❓ Kein Wissen", "🔌 Nur Schalter"],
  },
  {
    emoji: "📚",
    title: "Daten sind ihr Lehrbuch",
    text: "Wir können der KI nicht beibringen, was eine Katze ist. Aber wir können ihr Millionen Bilder, Texte und Sätze zeigen — sie soll es sich selbst daraus zusammenreimen.",
    visual: ["🖼️ Bilder", "📄 Texte", "📊 Zahlen"],
  },
  {
    emoji: "🔍",
    title: "Aus Beispielen werden Muster",
    text: "Je mehr Katzenbilder sie sieht, desto mehr bemerkt sie: spitze Ohren, Schnurrhaare, runde Augen. Muster, die in fast allen Katzenbildern vorkommen — das ist ihr 'Katzen-Wissen'.",
    visual: ["👂 spitze Ohren", "⁓ Schnurrhaar", "👁️ runde Augen"],
  },
  {
    emoji: "⚖️",
    title: "Mehr Beispiele = bessere Treffer",
    text: "Sieht sie 10 Bilder, rät sie zu 50 %. Sieht sie 1 Million, trifft sie fast immer. Daten sind der Treibstoff: ohne genug davon bleibt die KI ein schlechter Rater.",
    visual: ["10 Bilder → 50 %", "1 Mio. Bilder → 99 %"],
  },
  {
    emoji: "🗣️",
    title: "Ganz egal, ob es um Wörter geht",
    text: "Ein Sprach-LLM hat Milliarden von Sätzen gelesen. Darum kennt es Grammatik, Fachwissen und sogar Humor — nicht weil es geboren wurde, sondern weil es so viel 'gelesen' hat.",
    visual: ["📖 Milliarden Sätze", "🧠 Muster im Text"],
  },
];

export function WhyDataSlide() {
  return (
    <KidStepsSlide
      kicker="Modul 1 · Warum Daten?"
      title="Warum braucht KI"
      highlight="Daten?"
      intro="Weil sie nichts weiß, was wir ihr nicht zeigen. Alles, was eine KI kann, hat sie irgendwo in Daten gesehen."
      analogy="Ein Baby lernt Katzen kennen, weil es sie immer wieder sieht. KI macht dasselbe — nur mit Millionen Beispielen statt einigen hundert."
      steps={whySteps}
    />
  );
}

const sourceSteps: KidStep[] = [
  {
    emoji: "🌍",
    title: "Das Internet",
    text: "Wikipedia, Webseiten, Foren, Nachrichten — das ist das Lesefutter eines Sprachmodells. Millionen von Sätzen in jeder Sprache, zu jedem Thema.",
    visual: ["📖 Wikipedia", "🌐 Webseiten", "💬 Foren"],
  },
  {
    emoji: "📕",
    title: "Bücher und Fachtexte",
    text: "Bücher sind besonders wertvoll: Sie haben lange, zusammenhängende Gedanken. Darum kann die KI nicht nur einzelne Wörter, sondern ganze Erklärungen bauen.",
    visual: ["📚 Romane", "🔬 Wissenschaft", "📰 Artikel"],
  },
  {
    emoji: "✅",
    title: "Menschen zeigen gute Antworten",
    text: "Damit die KI hilfreich und höflich antwortet, bewerten echte Menschen ihre Antworten: gut, schlecht, gefährlich. Daraus lernt sie, was eine 'gute' Antwort ist.",
    visual: ["👍 gut", "👎 schlecht", "⚠️ gefährlich"],
  },
  {
    emoji: "🧹",
    title: "Daten putzen",
    text: "Doppelte, falsche oder kaputte Beispiele fliegen raus. Denn was im Lehrbuch Müll ist, lernt die KI als Wahrheit — Müll rein, Müll raus.",
    visual: ["🔁 Dubletten weg", "❌ Fehler weg", "🧼 Sauber"],
  },
  {
    emoji: "⚖️",
    title: "Ausgewogen ist wichtig",
    text: "Nur Rezepte? Dann redet sie nur über Essen. Die Mischung muss stimmen — sonst kennt die KI nur eine Welt aus einem Winkel.",
    visual: ["🍽️ Rezepte", "🎨 Kunst", "🧮 Mathe"],
  },
];

export function WhereDataSlide() {
  return (
    <KidStepsSlide
      kicker="Modul 1 · Woher kommt sie?"
      title="Woher kommen die"
      highlight="Daten?"
      intro="Die KI 'liest' nicht wie du ein Buch liest. Aber alles, was sie kann, stammt aus Beispielen, die Menschen ihr gegeben haben."
      analogy="Wie ein Schüler, der tausende Bücher liest — nur in Wochen statt Jahren, und ohne je zu verstehen, warum die Bücher geschrieben wurden."
      steps={sourceSteps}
    />
  );
}
