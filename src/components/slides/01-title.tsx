import { motion } from "motion/react";
import mojoraLogo from "@/assets/mojora-learn.svg";

export function TitleSlide() {
  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-luxury-grid">
      {/* Ornaments */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}
      >
        <div className="absolute top-[18%] left-[12%] w-[260px] h-[260px] rounded-full"
             style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold) 30%, transparent), transparent 70%)", filter: "blur(40px)" }} />
        <div className="absolute bottom-[12%] right-[10%] w-[320px] h-[320px] rounded-full"
             style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold-deep) 25%, transparent), transparent 70%)", filter: "blur(50px)" }} />
      </motion.div>

      {/* Top kicker */}
      <motion.div
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }}
        className="absolute top-32 left-1/2 -translate-x-1/2 flex items-center gap-4"
      >
        <div className="w-16 gold-line" />
        <span className="slide-kicker">Mojora Learn · NextGen Lehrdemo</span>
        <div className="w-16 gold-line" />
      </motion.div>

      <div className="flex flex-col items-center text-center px-32 z-10">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 w-32 h-32 rounded-2xl overflow-hidden"
          style={{ boxShadow: "0 30px 80px -20px color-mix(in oklab, var(--gold) 50%, transparent)" }}
        >
          <img src={mojoraLogo} alt="Mojora AI" className="w-full h-full object-cover" />
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.7 }}
          className="slide-title-lg"
        >
          Mojora AI <span className="text-gold-gradient">NextGen</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.75, duration: 0.7 }}
          className="slide-subtitle mt-8 max-w-[1100px]"
        >
          KI verstehen. KI nutzen. <span className="text-foreground">Zukunft gestalten.</span>
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 w-[420px] gold-line origin-center"
        />

        <motion.div
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.15, duration: 0.6 }}
          className="mt-12 flex items-center gap-10 slide-chrome text-muted-foreground"
        >
          <Pill>Lehrdemo · Oktober 2026</Pill>
          <Pill>Aktueller Workshop: mojora.ai</Pill>
          <Pill>Vor Ort & Online</Pill>
          <Pill>Keine Vorkenntnisse</Pill>
        </motion.div>
      </div>

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 slide-chrome text-muted-foreground">
        <a href="https://mojora.ai" target="_blank" rel="noopener noreferrer">mojora.ai</a> · <a href="mailto:office@mojora.ai">office@mojora.ai</a> · <a href="tel:+436703501337">+43 670 350 13 37</a>
      </div>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-5 py-2 rounded-full gold-border" style={{ background: "color-mix(in oklab, var(--gold) 6%, transparent)" }}>
      {children}
    </span>
  );
}
