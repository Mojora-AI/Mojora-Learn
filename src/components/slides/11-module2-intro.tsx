import { motion } from "motion/react";
import { Wrench } from "lucide-react";

export function Module2IntroSlide() {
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
          02
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="absolute bottom-20 left-20 right-20 flex items-center gap-4"
        >
          <Wrench className="w-8 h-8" style={{ color: "var(--gold)" }} />
          <span className="slide-kicker">Modul Zwei</span>
        </motion.div>
      </div>

      <div className="px-24 py-28 flex flex-col justify-center">
        <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
          <div className="slide-kicker mb-6">Was wir jetzt vergleichen</div>
          <h2 className="slide-title leading-none">KI-Tools <span className="text-gold-gradient">vergleichen</span></h2>
          <p className="slide-subtitle mt-8 leading-snug">
            Elf Chat-Apps und ihre Sprachmodelle — welches Werkzeug passt zu welcher Aufgabe?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="mt-14 space-y-5"
        >
          {[
            "ChatGPT, Copilot, Claude, Gemini & Perplexity",
            "DeepSeek, Le Chat, Meta AI, Qwen, Grok & Kimi",
            "Chat-App und Sprachmodell unterscheiden",
            "Stärken, Grenzen & praktische Beispiele",
            "Gleiche Aufgabe — Ergebnisse vergleichen",
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
              className="flex items-center gap-5 slide-body"
            >
              <span className="font-display text-2xl text-gold-gradient w-10">0{i + 1}</span>
              <span className="w-px h-7" style={{ background: "var(--gold)" }} />
              <span>{t}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
