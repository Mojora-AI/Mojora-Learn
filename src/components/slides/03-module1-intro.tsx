import { motion } from "motion/react";
import { Brain } from "lucide-react";

export function ModuleIntroSlide() {
  return (
    <div className="w-full h-full grid grid-cols-2">
      {/* Left: huge number */}
      <div className="relative flex items-center justify-center bg-luxury-grid"
           style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--gold) 8%, var(--background)), var(--background))" }}>
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display leading-none text-gold-gradient"
          style={{ fontSize: 520, fontWeight: 700 }}
        >
          01
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="absolute bottom-20 left-20 right-20 flex items-center gap-4"
        >
          <Brain className="w-8 h-8" style={{ color: "var(--gold)" }} />
          <span className="slide-kicker">Modul Eins</span>
        </motion.div>
      </div>

      {/* Right: content */}
      <div className="px-24 py-28 flex flex-col justify-center">
        <motion.div initial={{ x: 30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.7 }}>
          <div className="slide-kicker mb-6">Was wir jetzt lernen</div>
          <h2 className="slide-title leading-none">KI <span className="text-gold-gradient">verstehen</span></h2>
          <p className="slide-subtitle mt-8 leading-snug">
            Die Grundlagen der Künstlichen Intelligenz – einfach, spannend und ohne Fachchinesisch erklärt.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="mt-14 space-y-5"
        >
          {[
            "Was Künstliche Intelligenz überhaupt ist",
            "Unterschied Machine Learning · Deep Learning · neuronale Netze",
            "Was Large Language Models wie ChatGPT machen",
            "Wo KI heute bereits im Alltag eingesetzt wird",
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.12, duration: 0.5 }}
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
