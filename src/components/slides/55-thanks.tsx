import { motion } from "motion/react";
import mojoraLogo from "@/assets/mojora-learn.svg";
import qrCodeUrl from "@/assets/qr-mojora.png";

export function ThanksSlide() {
  return (
    <div className="w-full h-full relative flex flex-col items-center justify-center bg-luxury-grid">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}
      >
        <div className="absolute top-[18%] left-[12%] w-[300px] h-[300px] rounded-full"
             style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold) 30%, transparent), transparent 70%)", filter: "blur(50px)" }} />
        <div className="absolute bottom-[12%] right-[10%] w-[340px] h-[340px] rounded-full"
             style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold-deep) 25%, transparent), transparent 70%)", filter: "blur(60px)" }} />
      </motion.div>

      <motion.div
        initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
        className="absolute top-32 left-1/2 -translate-x-1/2 flex items-center gap-4"
      >
        <div className="w-16 gold-line" />
        <span className="slide-kicker">Ende · Mojora Learn</span>
        <div className="w-16 gold-line" />
      </motion.div>

      <div className="flex flex-col items-center text-center px-32 z-10">
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 w-32 h-32 rounded-2xl overflow-hidden"
          style={{ boxShadow: "0 30px 80px -20px color-mix(in oklab, var(--gold) 50%, transparent)" }}
        >
          <img src={mojoraLogo} alt="Mojora AI" className="w-full h-full object-cover" />
        </motion.div>

        <motion.h1
          initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.7 }}
          className="slide-title-lg"
        >
          Danke. <span className="text-gold-gradient">Jetzt seid ihr dran.</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.75, duration: 0.7 }}
          className="slide-subtitle mt-8 max-w-[1100px]"
        >
          KI verstehen. KI nutzen. <span className="text-foreground">Verantwortung übernehmen.</span>
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 w-[420px] gold-line origin-center"
        />

        <motion.div
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.15 }}
          className="mt-12 slide-body-lg"
          style={{ color: "color-mix(in oklab, var(--foreground) 85%, transparent)" }}
        >
          Bleibt neugierig. Bleibt kritisch. Bleibt menschlich.
        </motion.div>
      </div>

      <motion.div
        initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.3, duration: 0.7 }}
        className="absolute bottom-32 right-24 z-10 flex flex-col items-center"
      >
        <div
          className="relative p-5 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, #0a0a0a 0%, #1a1410 100%)",
            border: "2px solid color-mix(in oklab, var(--gold) 70%, transparent)",
            boxShadow: "0 25px 60px -15px color-mix(in oklab, var(--gold) 45%, transparent), inset 0 0 0 1px color-mix(in oklab, var(--gold) 25%, transparent)",
          }}
        >
          <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 rounded-tl-xl" style={{ borderColor: "var(--gold)" }} />
          <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 rounded-tr-xl" style={{ borderColor: "var(--gold)" }} />
          <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 rounded-bl-xl" style={{ borderColor: "var(--gold)" }} />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 rounded-br-xl" style={{ borderColor: "var(--gold)" }} />
          <div className="bg-white p-3 rounded-lg">
            <img src={qrCodeUrl} alt="QR-Code zu mojora.ai" className="w-[220px] h-[220px] block" />
          </div>
        </div>
        <div className="mt-4 slide-kicker text-gold-gradient">Scannen & starten</div>
        <div className="mt-1 slide-caption text-muted-foreground">mojora.ai</div>
      </motion.div>

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 slide-chrome text-muted-foreground">
        <a href="https://mojora.ai" target="_blank" rel="noopener noreferrer">mojora.ai</a> · <a href="mailto:office@mojora.ai">office@mojora.ai</a> · <a href="tel:+436703501337">+43 670 350 13 37</a>
      </div>
    </div>
  );
}
