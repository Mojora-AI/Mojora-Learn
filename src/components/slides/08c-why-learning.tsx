import { motion } from "motion/react";

const c = {
  human: {
    title: "Kind lernt Katze erkennen",
    steps: [
      "Mama zeigt: das ist eine Katze",
      "Kind sieht hunderte Katzen",
      "Erkennt auch fremde Katzen",
    ],
    foot: "Aus vielen Beispielen entsteht ein Gefühl für Katzen.",
  },
  machine: {
    title: "KI lernt Katze erkennen",
    steps: [
      "Wir zeigen 1 Mio. Katzenbilder mit Label",
      "Modell justiert Millionen Stellschrauben",
      "Erkennt auch unbekannte Katzen",
    ],
    foot: "Aus Zahlenmustern entsteht statistische Erkennung.",
  },
};

export function WhyLearningSlide() {
  return (
    <div className="w-full h-full px-24 py-20 flex flex-col overflow-hidden">
      <div className="slide-kicker mb-3">Modul 1 · Begriff klären</div>
      <h2 className="slide-title">
        Warum sagen wir <span className="text-gold-gradient">lernen</span>?
      </h2>
      <p className="slide-body text-muted-foreground mt-5 max-w-[1100px]">
        Eine Maschine versteht nichts — sie passt Zahlen an, bis ihre Vorhersagen stimmen.
        Trotzdem ähnelt der Prozess verblüffend dem, wie wir Menschen Dinge lernen:
        durch Wiederholung, Feedback und winzige Korrekturen.
      </p>

      <div className="mt-10 grid grid-cols-2 gap-6 flex-1 min-h-0">
        <Card label="Mensch" data={c.human} delay={0.2} subtle />
        <Card label="Maschine" data={c.machine} delay={0.4} />
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="mt-6 text-center slide-body"
      >
        <span className="text-muted-foreground">Gleiche Mechanik — </span>
        <span className="text-gold-gradient font-display">aber kein Bewusstsein.</span>
      </motion.div>
    </div>
  );
}

function Card({
  label, data, delay, subtle,
}: { label: string; data: typeof c.human; delay: number; subtle?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
      className="rounded-3xl p-7 border flex flex-col"
      style={{
        borderColor: subtle
          ? "color-mix(in oklab, var(--gold) 30%, transparent)"
          : "color-mix(in oklab, var(--gold) 60%, transparent)",
        background: subtle
          ? "color-mix(in oklab, var(--gold) 4%, transparent)"
          : "color-mix(in oklab, var(--gold) 10%, transparent)",
      }}
    >
      <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-3">{label}</div>
      <div className="font-display text-gold-gradient" style={{ fontSize: 28 }}>{data.title}</div>
      <div className="mt-5 space-y-3">
        {data.steps.map((s, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.2 + i * 0.15 }}
            className="flex items-start gap-3">
            <span className="font-display text-gold-gradient shrink-0" style={{ fontSize: 20 }}>{i + 1}</span>
            <span className="slide-caption">{s}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-auto pt-6 text-sm text-muted-foreground italic">→ {data.foot}</div>
    </motion.div>
  );
}
