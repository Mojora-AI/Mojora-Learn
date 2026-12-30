import { motion } from "motion/react";
import { Brain, Wrench, MessageSquare, GraduationCap, ShieldCheck } from "lucide-react";

const modules = [
  { n: "01", icon: Brain,         title: "KI verstehen",            desc: "Grundlagen, Machine Learning, Deep Learning und ChatGPT",   active: true },
  { n: "02", icon: Wrench,        title: "KI-Tools vergleichen",    desc: "ChatGPT, Copilot, Claude, Gemini und Perplexity" },
  { n: "03", icon: MessageSquare, title: "Richtig prompten",        desc: "Die 5 goldenen Regeln für bessere Ergebnisse" },
  { n: "04", icon: GraduationCap, title: "KI für Schule & Studium", desc: "Lernen, Recherchieren, Schreiben und Präsentieren" },
  { n: "05", icon: ShieldCheck,   title: "Datenschutz",                 desc: "Sicher, ehrlich und faktenbasiert arbeiten" },
];

export function AgendaSlide() {
  return (
    <div className="w-full h-full px-32 py-28 flex flex-col">
      <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
        <div className="slide-kicker mb-5">Agenda · 6 Stunden Workshop</div>
        <h2 className="slide-title">
          Fünf kompakte <span className="text-gold-gradient">Module</span>
        </h2>
        <p className="slide-subtitle mt-5 max-w-[1200px]">
          Verständlich, praxisnah und sofort anwendbar.
        </p>
      </motion.div>

      <div className="mt-16 grid grid-cols-5 gap-6 flex-1">
        {modules.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.n}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-2xl p-8 flex flex-col ${m.active ? "" : "gold-border"}`}
              style={m.active ? {
                background: "linear-gradient(180deg, color-mix(in oklab, var(--gold) 16%, transparent), color-mix(in oklab, var(--gold) 4%, transparent))",
                border: "1px solid var(--gold)",
                boxShadow: "0 30px 80px -30px color-mix(in oklab, var(--gold) 40%, transparent)",
              } : { background: "color-mix(in oklab, var(--card) 80%, transparent)" }}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-display text-5xl text-gold-gradient">{m.n}</span>
                <div className="w-14 h-14 rounded-xl grid place-items-center gold-border"
                     style={{ background: "color-mix(in oklab, var(--gold) 12%, transparent)" }}>
                  <Icon className="w-7 h-7" style={{ color: "var(--gold)" }} />
                </div>
              </div>
              <div className="slide-body-lg font-medium mb-3">{m.title}</div>
              <div className="slide-caption">{m.desc}</div>
              {m.active && (
                <motion.div
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 0.6 }}
                  className="absolute -bottom-3 left-8 right-8 h-1 rounded-full origin-left"
                  style={{ background: "linear-gradient(90deg, var(--gold-deep), var(--gold-soft))" }}
                />
              )}
              {m.active && (
                <div className="absolute -top-3 left-8 px-3 py-1 rounded-full slide-chrome"
                     style={{ background: "var(--gold)", color: "var(--ink)" }}>
                  Jetzt
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
