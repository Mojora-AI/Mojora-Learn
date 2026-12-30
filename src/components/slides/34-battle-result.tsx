import { motion } from "motion/react";
import { Trophy } from "lucide-react";

const ROWS = [
  { task: "Bewerbung & Marketing-Text", winner: "ChatGPT",    color: "#10A37F", why: "Allrounder, gute deutsche Formulierungen" },
  { task: "Technische Mail in Outlook", winner: "Copilot",    color: "#0078D4", why: "Sitzt direkt in deinem Posteingang" },
  { task: "Langer Text, Stil & Nuancen", winner: "Claude",     color: "#CC785C", why: "Schreibt am natürlichsten, beste Tonalität" },
  { task: "Lernhilfe aus eigenen PDFs",  winner: "Gemini",     color: "#4285F4", why: "NotebookLM macht Podcast & Karteikarten" },
  { task: "Recherche mit Quellen",       winner: "Perplexity", color: "#20B8CD", why: "Live-Web mit echten, prüfbaren Quellen" },
];

export function BattleResultSlide() {
  return (
    <div className="w-full h-full px-28 py-24 flex flex-col">
      <div className="flex items-center gap-5">
        <Trophy className="w-12 h-12" style={{ color: "var(--gold)" }} />
        <div>
          <div className="slide-kicker">Auswertung</div>
          <h2 className="slide-title leading-none mt-2">Welches Tool <span className="text-gold-gradient">kann es besser?</span></h2>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-8 w-full gold-line origin-left"
      />

      <div className="mt-10 flex flex-col gap-3 flex-1">
        {ROWS.map((r, i) => (
          <motion.div key={r.task}
            initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.1 }}
            className="grid grid-cols-[1.2fr_auto_1fr] gap-6 items-center rounded-xl p-5"
            style={{ background: "color-mix(in oklab, var(--card) 70%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 22%, transparent)" }}>
            <div className="slide-body">{r.task}</div>
            <div className="flex items-center gap-3 px-5 py-2 rounded-lg shrink-0"
                 style={{ background: `color-mix(in oklab, ${r.color} 15%, transparent)`, border: `1px solid ${r.color}` }}>
              <Trophy className="w-5 h-5" style={{ color: r.color }} />
              <span className="slide-body font-medium" style={{ color: r.color }}>{r.winner}</span>
            </div>
            <div className="slide-caption text-muted-foreground">{r.why}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9 }}
        className="mt-8 rounded-xl p-5 gold-border text-center"
        style={{ background: "color-mix(in oklab, var(--gold) 8%, transparent)" }}>
        <div className="slide-body">
          <span className="text-gold-gradient font-medium">Goldene Regel:</span> Nicht das beste Tool — das passende Tool gewinnt.
        </div>
      </motion.div>
    </div>
  );
}
