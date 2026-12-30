import { motion } from "motion/react";
import { Lightbulb, FileText, Mail, Search, BookOpen, ImageIcon } from "lucide-react";

const cases = [
  { icon: Lightbulb, task: "Brainstorming & Ideen",        pick: "ChatGPT",    color: "#10A37F" },
  { icon: Mail,      task: "Mail in Outlook beantworten",  pick: "Copilot",    color: "#0078D4" },
  { icon: FileText,  task: "Langen Text analysieren",      pick: "Claude",     color: "#D97757" },
  { icon: Search,    task: "Aktuelle Recherche mit Quellen", pick: "Perplexity", color: "#20B8CD" },
  { icon: BookOpen,  task: "YouTube-Video zusammenfassen",   pick: "Gemini",     color: "#4285F4" },
  { icon: ImageIcon, task: "Bild generieren",              pick: "ChatGPT",    color: "#10A37F" },
];

export function WhichWhenSlide() {
  return (
    <div className="w-full h-full px-28 py-24 flex flex-col">
      <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="slide-kicker mb-5">Modul 2 · In der Praxis</div>
        <h2 className="slide-title">
          Welches Tool <span className="text-gold-gradient">wann?</span>
        </h2>
        <p className="slide-subtitle mt-5 max-w-[1200px] text-muted-foreground">
          Das richtige Werkzeug zur richtigen Aufgabe.
        </p>
      </motion.div>

      <div className="mt-14 grid grid-cols-3 grid-rows-2 gap-6 flex-1">
        {cases.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.task}
              initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
              className="rounded-2xl p-7 gold-border flex flex-col justify-between"
              style={{ background: "color-mix(in oklab, var(--card) 70%, transparent)" }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl grid place-items-center shrink-0 gold-border"
                     style={{ background: "color-mix(in oklab, var(--gold) 10%, transparent)" }}>
                  <Icon className="w-7 h-7" style={{ color: "var(--gold)" }} />
                </div>
                <div className="slide-body-lg">{c.task}</div>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="slide-kicker text-muted-foreground">Nimm</span>
                <span className="slide-body font-medium" style={{ color: c.color }}>{c.pick}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
