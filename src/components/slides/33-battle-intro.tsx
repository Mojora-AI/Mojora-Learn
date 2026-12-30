import { motion } from "motion/react";
import { Swords, Sparkles, Briefcase, BookOpen, Gem, Search } from "lucide-react";

const TOOLS = [
  { name: "ChatGPT",    color: "#10A37F", Icon: Sparkles },
  { name: "Copilot",    color: "#0078D4", Icon: Briefcase },
  { name: "Claude",     color: "#CC785C", Icon: BookOpen },
  { name: "Gemini",     color: "#4285F4", Icon: Gem },
  { name: "Perplexity", color: "#20B8CD", Icon: Search },
];

export function BattleIntroSlide() {
  return (
    <div className="w-full h-full px-28 py-24 flex flex-col">
      <div className="flex items-center gap-5">
        <Swords className="w-12 h-12" style={{ color: "var(--gold)" }} />
        <div>
          <div className="slide-kicker">Übung 06 · Battle</div>
          <h2 className="slide-title leading-none mt-2">Eine Aufgabe — <span className="text-gold-gradient">5 Tools</span></h2>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-8 w-[260px] gold-line origin-left"
      />

      <div className="mt-10 grid grid-cols-[1.3fr_1fr] gap-10 flex-1 min-h-0">
        <motion.div
          initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
          className="rounded-2xl p-7 gold-border flex flex-col"
          style={{ background: "color-mix(in oklab, var(--gold) 6%, transparent)" }}>
          <div className="slide-kicker mb-4" style={{ color: "var(--gold)" }}>Die gemeinsame Aufgabe</div>
          <div className="slide-body-lg mb-4">
            Erkläre <span className="text-gold-gradient">den Satz des Pythagoras</span> einer 13-jährigen Schülerin —
            mit Beispiel aus dem Alltag, in maximal 150 Wörtern.
          </div>
          <div className="slide-caption text-muted-foreground">
            Gleicher Prompt in alle 5 Tools kopieren. Antworten nebeneinander legen.
            Wer erklärt am klarsten? Wer am unterhaltsamsten? Wer am genauesten?
          </div>

          <div className="mt-auto pt-6">
            <div className="slide-kicker mb-3" style={{ color: "var(--gold)" }}>Bewertungskriterien</div>
            <div className="grid grid-cols-2 gap-2 slide-caption">
              <div>· Verständlichkeit</div>
              <div>· Beispielqualität</div>
              <div>· Sachliche Richtigkeit</div>
              <div>· Länge eingehalten?</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-3">
          {TOOLS.map((t, i) => (
            <motion.div key={t.name}
              initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 + i * 0.08 }}
              className="rounded-xl p-4 flex items-center gap-4"
              style={{ background: `color-mix(in oklab, ${t.color} 10%, transparent)`, border: `1px solid ${t.color}` }}>
              <div className="w-10 h-10 rounded-lg grid place-items-center shrink-0"
                   style={{ background: `color-mix(in oklab, ${t.color} 20%, transparent)` }}>
                <t.Icon className="w-5 h-5" style={{ color: t.color }} />
              </div>
              <div className="slide-body font-medium">{t.name}</div>
              <div className="ml-auto slide-caption text-muted-foreground">Runde {i + 1}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
