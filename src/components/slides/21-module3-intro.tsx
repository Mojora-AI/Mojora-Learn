import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";

export function Module3IntroSlide() {
  return (
    <div className="w-full h-full grid grid-cols-2">
      <div className="relative flex items-center justify-center bg-luxury-grid"
           style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--gold) 8%, var(--background)), var(--background))" }}>
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display leading-none text-gold-gradient"
          style={{ fontSize: 520, fontWeight: 700 }}
        >
          03
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="absolute bottom-20 left-20 right-20 flex items-center gap-4"
        >
          <GraduationCap className="w-8 h-8" style={{ color: "var(--gold)" }} />
          <span className="slide-kicker">Workshop beginnt</span>
        </motion.div>
      </div>

      <div className="px-24 py-28 flex flex-col justify-center">
        <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
          <div className="slide-kicker mb-6">Schluss mit Zuschauen</div>
          <h2 className="slide-title leading-none">
            Jetzt <span className="text-gold-gradient">üben wir</span>
          </h2>
          <p className="slide-subtitle mt-8 leading-snug max-w-[700px]">
            Wir lernen die 5 Regeln für gute Prompts — und probieren sofort jede mit echten Aufgaben aus.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="mt-14 grid grid-cols-2 gap-5"
        >
          {[
            { k: "Theorie", v: "5 Regeln" },
            { k: "Übungen", v: "3 Aufgaben" },
            { k: "Battle", v: "Alle Tools, 1 Aufgabe" },
            { k: "Dauer", v: "~ 45 Minuten" },
          ].map((t, i) => (
            <motion.div key={t.k}
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9 + i * 0.08 }}
              className="rounded-xl p-5 gold-border"
              style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}>
              <div className="slide-kicker" style={{ color: "var(--gold)" }}>{t.k}</div>
              <div className="slide-body-lg mt-1">{t.v}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
