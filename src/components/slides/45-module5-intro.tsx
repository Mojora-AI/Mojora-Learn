import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";

export function Module5IntroSlide() {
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
          05
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="absolute bottom-20 left-20 right-20 flex items-center gap-4"
        >
          <ShieldCheck className="w-8 h-8" style={{ color: "var(--gold)" }} />
          <span className="slide-kicker">Datenschutz & Verantwortung</span>
        </motion.div>
      </div>

      <div className="px-20 py-20 flex flex-col justify-start">
        <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
          <div className="slide-kicker mb-5">Sicher · ehrlich · rechtlich sauber</div>
          <h2 className="slide-title leading-none">
            KI nutzen <span className="text-gold-gradient">mit Kopf</span>
          </h2>
          <p className="slide-subtitle mt-6 leading-snug max-w-[700px]">
            KI ist mächtig — aber sie macht dich verantwortlich. Wer was reinwirft, was rauskommt, was du damit machst: das bleibt deine Sache.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="mt-8 grid grid-cols-2 gap-4"

        >
          {[
            { k: "DSGVO", v: "Was darf rein, was nicht?" },
            { k: "EU AI Act", v: "Die 4 Risiko-Klassen" },
            { k: "Halluzinationen", v: "Erkennen & gegenprüfen" },
            { k: "Missbrauch", v: "Reale Fälle — was schiefging" },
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
