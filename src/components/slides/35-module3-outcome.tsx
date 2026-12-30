import { motion } from "motion/react";
import { Check } from "lucide-react";

export function Module3OutcomeSlide() {
  return (
    <div className="w-full h-full px-32 py-28 grid grid-cols-[1fr_1fr] gap-20 items-center">
      <div>
        <div className="slide-kicker mb-6">Modul 3 · Ergebnis</div>
        <h2 className="slide-title">
          Du kannst jetzt <span className="text-gold-gradient">prompten.</span>
        </h2>
        <p className="slide-subtitle mt-8 max-w-[700px]">
          Keine Floskeln, keine schwammigen Antworten — du holst aus jedem Tool das raus, was du wirklich brauchst.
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
          <div className="slide-kicker mb-4">Als nächstes</div>
          <div className="slide-body-lg">Modul 4 · <span className="text-gold-gradient">KI für Schule & Studium</span></div>
          <div className="slide-caption mt-2">Jetzt wenden wir das Prompting gezielt aufs Lernen an.</div>
        </motion.div>
      </div>

      <div className="space-y-4">
        {[
          "Die 5 Bausteine für jeden guten Prompt",
          "Ziel · Rolle · Kontext · Format · Iteration",
          "Bewerbung mit ChatGPT geschrieben",
          "Technischen Brief mit Copilot formuliert",
          "Recherche mit Perplexity belegt",
          "Tool-Battle — du weisst, wer wann gewinnt",
        ].map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            className="flex items-center gap-5 p-4 rounded-xl gold-border"
            style={{ background: "color-mix(in oklab, var(--gold) 6%, transparent)" }}
          >
            <div className="w-9 h-9 rounded-full grid place-items-center shrink-0"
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
