import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const demoCat = new URL("../../assets/demo-cat.svg", import.meta.url).href;

const examples = [
  {
    q: "Was ist auf diesem Foto? 📸",
    image: demoCat,
    a: "Eine getigerte Katze, die auf einem grauen Sofa schläft.\nIm Hintergrund: ein Bücherregal und eine Zimmerpflanze.",
    ai: "Bild-KI · Vision",
  },

  {
    q: `Übersetze: »Ich hätte gern einen Espresso, bitte.«`,
    a: `🇬🇧 "I'd like an espresso, please."\n🇮🇹 "Vorrei un espresso, per favore."\n🇫🇷 "Je voudrais un espresso, s'il vous plaît."`,
    ai: "Sprach-KI · Übersetzung",
  },
  {
    q: "Schreibe eine kurze Entschuldigungs-Mail an meinen Chef – ich bin krank.",
    a: "Betreff: Krankmeldung\n\nGuten Morgen Herr Müller,\nleider bin ich heute krank und kann nicht ins Büro kommen.\nIch melde mich morgen mit einem Update.\n\nViele Grüße",
    ai: "Text-KI · ChatGPT",
  },
  {
    q: "Erfinde ein Rezept aus: Nudeln, Tomaten, Knoblauch.",
    a: "🍝 Aglio e Pomodoro\n1. Nudeln kochen.\n2. Knoblauch in Olivenöl anbraten.\n3. Tomaten dazu, 5 Min köcheln.\n4. Mit Basilikum & Parmesan servieren.",
    ai: "Text-KI · Kreativ",
  },
  {
    q: "Erkläre einem 10-Jährigen, was ein schwarzes Loch ist.",
    a: "Stell dir einen Staubsauger im Weltall vor – aber so stark, dass nicht mal Licht entkommt. Wer zu nah kommt, wird für immer eingesaugt. 🌌",
    ai: "Text-KI · Erklärung",
  },
  {
    q: "Wie wird das Wetter morgen in Wien?",
    a: "🌤 18 °C, am Vormittag sonnig, ab 16 Uhr leichte Regenschauer.\nWind: 12 km/h aus West. Regenschirm empfohlen.",
    ai: "Vorhersage-KI",
  },
  {
    q: "Mach mir eine Playlist für Konzentration beim Lernen.",
    a: "🎧 Fokus-Mix (60 Min)\n• Ludovico Einaudi – Nuvole Bianche\n• Bonobo – Kong\n• Nils Frahm – Says\n• Tycho – Awake\n• Lo-Fi Beats Vol. 3",
    ai: "Empfehlungs-KI",
  },
  {
    q: "Schreibe ein Haiku über künstliche Intelligenz.",
    a: "Silizium denkt /\nMillionen Muster im Licht /\nLernend ohne Schlaf",
    ai: "Text-KI · Poesie",
  },
  {
    q: "Plane mir einen 3-Tages-Trip nach Rom.",
    a: "Tag 1: Kolosseum & Forum Romanum, Abend in Trastevere.\nTag 2: Vatikan, Petersdom, Engelsburg.\nTag 3: Spanische Treppe, Trevi-Brunnen, Pantheon, Gelato. 🍦",
    ai: "Reise-KI",
  },
  {
    q: `Korrigiere: »Ich habe gestern ins Kino gegangen.«`,
    a: `✅ »Ich bin gestern ins Kino gegangen.«\n\nGrund: Bei Bewegungs-Verben wie »gehen« nutzt man im Perfekt »sein«, nicht »haben«.`,
    ai: "Sprach-KI · Grammatik",
  },
];


export function WhatIsAISlide() {
  const [idx, setIdx] = useState(0);
  const ex = examples[idx];
  return (
    <div className="w-full h-full px-32 py-28 grid grid-cols-[1fr_1.1fr] gap-20 items-center">
      <div>
        <div className="slide-kicker mb-6">Modul 1 · Grundlagen</div>
        <h2 className="slide-title">
          Was ist <span className="text-gold-gradient">KI</span>?
        </h2>
        <p className="slide-subtitle mt-8 max-w-[700px]">
          Computer-Systeme, die Aufgaben lösen, für die normalerweise menschliche Intelligenz nötig ist – sie <em>lernen</em> aus Beispielen, statt nur Regeln abzuarbeiten.
        </p>
        <div className="mt-12 space-y-4">
          {[
            ["Wahrnehmen", "Bilder, Sprache, Text verstehen"],
            ["Lernen", "Muster in Daten erkennen"],
            ["Entscheiden", "Vorschläge & Antworten geben"],
          ].map(([k, v], i) => (
            <motion.div
              key={k}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.15 }}
              className="flex items-baseline gap-6"
            >
              <span className="font-display text-3xl text-gold-gradient w-44">{k}</span>
              <span className="slide-body text-muted-foreground">{v}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive demo */}
      <div className="glass rounded-3xl p-10 relative flex flex-col" style={{ minHeight: 620 }}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="slide-kicker">Beispiele · KI in Aktion</span>
            <span className="slide-chrome px-2 py-0.5 rounded-full text-muted-foreground" style={{ border: "1px solid color-mix(in oklab, var(--gold) 25%, transparent)" }}>Simulation</span>
          </div>
          <span className="px-3 py-1 rounded-full slide-chrome gold-border whitespace-nowrap" style={{ color: "var(--gold)" }}>{ex.ai}</span>
        </div>

        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <div className="slide-chrome tracking-widest uppercase text-muted-foreground mb-3">Frage</div>
              <div className="slide-body-lg font-medium mb-6">{ex.q}</div>
              {"image" in ex && ex.image && (
                <div className="mb-8 rounded-2xl overflow-hidden gold-border" style={{ maxWidth: 380 }}>
                  <img src={ex.image} alt="Eingabe-Bild" loading="lazy" width={1024} height={1024} className="w-full h-auto block" />
                </div>
              )}



              <div className="flex items-center gap-3 mb-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.4 }}
                  className="w-2 h-2 rounded-full" style={{ background: "var(--gold)" }}
                />
                <span className="slide-chrome tracking-widest uppercase text-muted-foreground">Beispiel-Antwort</span>
              </div>
              <div className="slide-body whitespace-pre-line" style={{ color: "var(--gold-soft)" }}>{ex.a}</div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 pt-6 flex items-center justify-between" style={{ borderTop: "1px solid color-mix(in oklab, var(--gold) 15%, transparent)" }}>
          <div className="flex gap-2">
            {examples.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i === idx ? 40 : 16,
                  background: i === idx ? "var(--gold)" : "color-mix(in oklab, var(--gold) 25%, transparent)",
                }}
              />
            ))}
          </div>
          <button
            onClick={() => setIdx((i) => (i + 1) % examples.length)}
            className="slide-chrome px-5 py-2 rounded-full gold-border hover:bg-[color-mix(in_oklab,var(--gold)_15%,transparent)] transition whitespace-nowrap"
            style={{ color: "var(--gold)" }}
          >
            Nächstes Beispiel →
          </button>
        </div>
      </div>

    </div>
  );
}
