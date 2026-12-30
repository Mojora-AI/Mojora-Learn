import { motion } from "motion/react";
import { Copyright, Shield, FileText } from "lucide-react";
import mojoraLogo from "@/assets/mojora-learn.svg";

export function CopyrightSlide() {
  const year = new Date().getFullYear();

  return (
    <div className="w-full h-full px-32 py-20 flex flex-col items-center justify-center relative bg-luxury-grid">
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      >
        <div className="absolute top-[15%] left-[15%] w-[280px] h-[280px] rounded-full"
             style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold) 22%, transparent), transparent 70%)", filter: "blur(50px)" }} />
        <div className="absolute bottom-[15%] right-[15%] w-[320px] h-[320px] rounded-full"
             style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--gold-deep) 18%, transparent), transparent 70%)", filter: "blur(60px)" }} />
      </motion.div>

      {/* Top kicker */}
      <motion.div
        initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15, duration: 0.6 }}
        className="flex items-center gap-4 mb-10 z-10"
      >
        <div className="w-16 gold-line" />
        <span className="slide-kicker">Urheberrecht · Impressum · Nutzung</span>
        <div className="w-16 gold-line" />
      </motion.div>

      {/* Logo + © */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-7 z-10"
      >
        <div className="w-28 h-28 rounded-2xl overflow-hidden"
             style={{ boxShadow: "0 25px 60px -15px color-mix(in oklab, var(--gold) 45%, transparent)" }}>
          <img src={mojoraLogo} alt="Mojora AI" className="w-full h-full object-cover" />
        </div>
        <div className="flex items-center gap-4">
          <Copyright className="w-14 h-14" style={{ color: "var(--gold)" }} strokeWidth={1.5} />
          <span className="font-display text-gold-gradient leading-none" style={{ fontSize: 120, fontWeight: 700 }}>
            {year}
          </span>
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.7 }}
        className="slide-title mt-10 text-center z-10"
      >
        Mojora <span className="text-gold-gradient">AI</span>
      </motion.h1>

      <motion.p
        initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }}
        className="slide-body-lg mt-5 text-center max-w-[1100px] z-10"
        style={{ color: "color-mix(in oklab, var(--foreground) 85%, transparent)" }}
      >
        Alle Rechte vorbehalten. Konzept, Inhalt und Gestaltung dieser Schulungsunterlagen sind urheberrechtlich geschützt.
      </motion.p>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ delay: 0.9, duration: 0.7 }}
        className="mt-10 w-[420px] gold-line origin-center z-10"
      />

      {/* Three blocks */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}
        className="mt-10 grid grid-cols-3 gap-6 max-w-[1500px] w-full z-10"
      >
        {[
          {
            Icon: FileText,
            kicker: "Created by",
            title: "Mojtaba Akhundzadeh",
            desc: "Konzeption, Inhalt und Durchführung der Mojora AI Schulung.",
          },
          {
            Icon: Copyright,
            kicker: "Inhaber der Rechte",
            title: "Mojora AI",
            desc: "office@mojora.ai · mojora.ai",
          },
          {
            Icon: Shield,
            kicker: "Nutzung",
            title: "Öffentliche Lehrdemo",
            desc: "Ansehen ist erlaubt; Vervielfältigung, Weitergabe oder kommerzielle Nutzung nur mit schriftlicher Zustimmung.",
          },
        ].map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + i * 0.1 }}
            className="rounded-2xl p-6 gold-border"
            style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}
          >
            <b.Icon className="w-7 h-7 mb-4" style={{ color: "var(--gold)" }} />
            <div className="slide-kicker" style={{ color: "var(--gold)" }}>{b.kicker}</div>
            <div className="slide-body-lg font-medium mt-2 leading-tight">{b.title}</div>
            <div className="slide-caption mt-3" style={{ lineHeight: 1.4, opacity: 0.85 }}>{b.desc}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 slide-chrome text-muted-foreground text-center max-w-[1300px]"
      >
        © {year} Mojora AI · Alle Rechte vorbehalten · Geschützt nach österreichischem Urheberrechtsgesetz (UrhG) und EU-Richtlinie 2001/29/EG
      </motion.div>
    </div>
  );
}
