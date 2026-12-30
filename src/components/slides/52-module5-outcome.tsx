import { motion } from "motion/react";
import { Check } from "lucide-react";

export function Module5OutcomeSlide() {
  return (
    <div className="w-full h-full px-32 py-28 grid grid-cols-[1fr_1fr] gap-20 items-center">
      <div>
        <div className="slide-kicker mb-6">Modul 5 · Ergebnis</div>
        <h2 className="slide-title">
          Du nutzt KI <span className="text-gold-gradient">verantwortlich.</span>
        </h2>
        <p className="slide-subtitle mt-8 max-w-[700px]">
          Du weisst, was rein darf und was nicht. Du erkennst, wenn die KI rät. Und du weisst, was rechtlich erlaubt ist — in der EU und in Österreich.
        </p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 w-[260px] gold-line origin-left"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          className="mt-12"
        >
          <div className="slide-kicker mb-4">Dein Werkzeugkasten ist komplett</div>
          <div className="slide-body-lg">5 Module · <span className="text-gold-gradient">eine neue Arbeitsweise</span></div>
          <div className="slide-caption mt-2">Verstehen · Vergleichen · Prompten · Lernen · Verantworten.</div>
        </motion.div>
      </div>

      <div className="space-y-4">
        {[
          "DSGVO-konform: Was darf rein, was nicht",
          "EU AI Act und die 4 Risiko-Klassen verstanden",
          "Lage in Österreich (RTR, Strafen, Schule)",
          "KI-Halluzinationen erkennen und gegenprüfen",
          "Urheberrecht bei Bildern, Texten, Stimmen",
          "Reale Missbrauchsfälle und wie man sie vermeidet",
          "6 Alltagsregeln für sichere Nutzung",
        ].map((t, i) => (
          <motion.div key={i}
            initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.08 }}
            className="flex items-start gap-4 p-4 rounded-xl gold-border"
            style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}
          >
            <div className="w-7 h-7 rounded-full grid place-items-center shrink-0"
                 style={{ background: "var(--gold)" }}>
              <Check className="w-4 h-4" style={{ color: "var(--ink)" }} />
            </div>
            <div className="slide-body">{t}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
