import { motion } from "motion/react";
import { Rocket, Check } from "lucide-react";

const STEPS = [
  { t: "Wähle ein echtes Fach", d: "Etwas, das du wirklich gerade lernen musst — keine Übungsbeispiele." },
  { t: "Lade dein Material hoch", d: "PDF, Skript, Foto vom Heft. Egal welches Tool — alle können das." },
  { t: "Baue 3 Dinge", d: "1 Zusammenfassung · 1 Quiz mit 10 Fragen · 1 Lernplan für 2 Wochen." },
  { t: "Teste mit jemandem", d: "Lass deinen Banknachbarn das Quiz machen. Funktioniert es? Verbessern." },
  { t: "Speichere alles", d: "Als PDF exportieren, in NotebookLM ablegen oder als Lovable-App publishen." },
];

export function ExerciseHandsOnSlide() {
  return (
    <div className="w-full h-full px-24 py-20 flex flex-col">
      <div className="flex items-center gap-5">
        <div className="font-display text-gold-gradient leading-none" style={{ fontSize: 80 }}>
          Hands-On
        </div>
        <div className="w-px h-16" style={{ background: "var(--gold)" }} />
        <div className="flex-1">
          <h2 className="slide-title leading-none">Jeder baut sein eigenes Lernpaket</h2>
          <div className="slide-caption mt-2" style={{ color: "color-mix(in oklab, var(--gold) 80%, transparent)" }}>
            20 Minuten · Tool deiner Wahl · echtes Material
          </div>
        </div>
        <div className="rounded-xl px-5 py-3 gold-border"
             style={{ background: "color-mix(in oklab, var(--gold) 10%, transparent)" }}>
          <Rocket className="w-7 h-7" style={{ color: "var(--gold)" }} />
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left"
      />

      <div className="mt-10 grid grid-cols-5 gap-5 flex-1">
        {STEPS.map((s, i) => (
          <motion.div key={i}
            initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.1 }}
            className="rounded-2xl p-6 flex flex-col gold-border relative"
            style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}>
            <div className="absolute -top-4 left-6 w-9 h-9 rounded-full grid place-items-center font-display"
                 style={{ background: "var(--gold)", color: "var(--ink)" }}>
              {i + 1}
            </div>
            <div className="slide-body-lg font-medium mt-4 leading-tight">{s.t}</div>
            <div className="slide-caption text-muted-foreground mt-3" style={{ lineHeight: 1.45 }}>{s.d}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
        className="mt-8 rounded-xl p-5 flex items-center gap-4"
        style={{ background: "color-mix(in oklab, var(--gold) 8%, transparent)", border: "1px solid var(--gold)" }}>
        <Check className="w-6 h-6 shrink-0" style={{ color: "var(--gold)" }} />
        <div className="slide-body">
          Am Ende präsentiert jeder sein Lernpaket in <span className="font-medium">90 Sekunden</span> —
          welches Tool, welches Material, was funktioniert hat.
        </div>
      </motion.div>
    </div>
  );
}
