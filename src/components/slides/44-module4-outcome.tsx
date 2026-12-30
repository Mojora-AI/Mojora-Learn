import { motion } from "motion/react";
import { Check } from "lucide-react";

export function Module4OutcomeSlide() {
  return (
    <div className="w-full h-full px-32 py-28 grid grid-cols-[1fr_1fr] gap-20 items-center">
      <div>
        <div className="slide-kicker mb-6">Modul 4 · Ergebnis</div>
        <h2 className="slide-title">
          Lernen wird <span className="text-gold-gradient">deine Sache.</span>
        </h2>
        <p className="slide-subtitle mt-8 max-w-[700px]">
          Aus jedem Skript, jedem Kapitel, jedem Thema baust du dir das Material, das wirklich zu dir passt.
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
          <div className="slide-body-lg">Modul 5 · <span className="text-gold-gradient">Datenschutz & Verantwortung</span></div>
          <div className="slide-caption mt-2">Sicher, ehrlich und rechtlich sauber mit KI arbeiten.</div>
        </motion.div>
      </div>

      <div className="space-y-4">
        {[
          "Zusammenfassungen und Lernkarten aus deinen Unterlagen",
          "Quizfragen automatisch generiert",
          "Realistischen Lernplan bis zur Prüfung",
          "Formeln und Fachbegriffe mit Theta verstanden",
          "Referat & Präsentation mit Claude geplant",
          "Eigene Lern-App mit Lovable gebaut",
          "Interaktive VA-Präsentation mit Base44",
          "Eigenes Lernpaket — fertig zum Nutzen",
        ].map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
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
