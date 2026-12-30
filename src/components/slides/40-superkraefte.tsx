import { motion } from "motion/react";
import { Layers, HelpCircle, CalendarRange, Sigma } from "lucide-react";

const POWERS = [
  { Icon: Layers,        label: "Zusammenfassen",  hint: "Skript → Lernkarten in Minuten" },
  { Icon: HelpCircle,    label: "Quizfragen",      hint: "Stoff automatisch abfragen lassen" },
  { Icon: CalendarRange, label: "Lernplan",        hint: "Bis zur Prüfung, Tag für Tag" },
  { Icon: Sigma,         label: "Formeln & Begriffe", hint: "Verstehen statt auswendig lernen" },
];

export function SuperkraefteSlide() {
  return (
    <div className="w-full h-full px-28 py-24 flex flex-col">
      <div>
        <div className="slide-kicker">Die 4 Lern-Superkräfte</div>
        <h2 className="slide-title mt-2">
          KI macht aus jedem Stoff <span className="text-gold-gradient">dein eigenes Lernmaterial</span>
        </h2>
        <p className="slide-subtitle text-muted-foreground mt-4 max-w-[1200px]">
          Vier Werkzeuge, die du in jedem Fach einsetzen kannst — von der Berufsschule bis zur Uni.
        </p>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-8 w-[240px] gold-line origin-left"
      />

      <div className="mt-16 grid grid-cols-4 gap-6 flex-1">
        {POWERS.map((s, i) => (
          <motion.div key={s.label}
            initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.12 }}
            className="relative rounded-2xl p-7 flex flex-col items-center text-center gold-border"
            style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}>
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full grid place-items-center font-display"
                 style={{ background: "var(--gold)", color: "var(--ink)" }}>
              {i + 1}
            </div>
            <s.Icon className="w-12 h-12 mt-3" style={{ color: "var(--gold)" }} />
            <div className="slide-body-lg font-medium mt-5">{s.label}</div>
            <div className="slide-caption text-muted-foreground mt-3">{s.hint}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
