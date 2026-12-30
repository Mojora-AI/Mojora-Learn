import { motion } from "motion/react";
import { Check } from "lucide-react";

export function Module1OutcomeSlide() {
  return (
    <div className="w-full h-full px-32 py-28 grid grid-cols-[1fr_1fr] gap-20 items-center">
      <div>
        <div className="slide-kicker mb-6">Modul 1 · Ergebnis</div>
        <h2 className="slide-title">
          Du verstehst jetzt <span className="text-gold-gradient">KI.</span>
        </h2>
        <p className="slide-subtitle mt-8 max-w-[700px]">
          Die wichtigsten Begriffe sitzen – die Berührungsängste sind weg. Bereit für die Tools.
        </p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 w-[260px] gold-line origin-left"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-12"
        >
          <div className="slide-kicker mb-4">Als nächstes</div>
          <div className="slide-body-lg">Modul 2 · <span className="text-gold-gradient">KI-Tools vergleichen</span></div>
          <div className="slide-caption mt-2">ChatGPT, Copilot, Claude, Gemini & Perplexity im direkten Vergleich.</div>
        </motion.div>
      </div>

      <div className="space-y-4">
        {[
          "Was Künstliche Intelligenz wirklich ist",
          "Unterschied zwischen ML, DL und neuronalen Netzen",
          "Wie ChatGPT & andere LLMs funktionieren",
          "Wo KI heute schon im Alltag steckt",
          "Warum KI Daten braucht, um zu lernen",
        ].map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
            className="flex items-center gap-5 p-5 rounded-xl gold-border"
            style={{ background: "color-mix(in oklab, var(--gold) 6%, transparent)" }}
          >
            <div className="w-10 h-10 rounded-full grid place-items-center shrink-0"
                 style={{ background: "var(--gold)" }}>
              <Check className="w-5 h-5" style={{ color: "var(--ink)" }} strokeWidth={3} />
            </div>
            <span className="slide-body">{t}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
