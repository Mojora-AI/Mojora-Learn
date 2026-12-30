import { motion } from "motion/react";
import { Clock, MessageSquare, Lightbulb, type LucideIcon } from "lucide-react";

export type ExerciseProps = {
  number: number;
  tool: string;
  vendor: string;
  brandColor: string;
  ToolIcon: LucideIcon;
  title: string;
  time: string;
  goal: string;
  prompt: string;
  tip: string;
};

export function ExerciseSlide({
  number, tool, vendor, brandColor, ToolIcon, title, time, goal, prompt, tip,
}: ExerciseProps) {
  const tint = (pct: number) => `color-mix(in oklab, ${brandColor} ${pct}%, transparent)`;

  return (
    <div className="w-full h-full px-20 py-12 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-5">
        <div className="font-display text-gold-gradient leading-none" style={{ fontSize: 64 }}>
          Übung 0{number}
        </div>
        <div className="w-px h-14" style={{ background: "var(--gold)" }} />
        <div className="flex-1">
          <h2 className="slide-title leading-none">{title}</h2>
        </div>
        <div className="flex items-center gap-3 rounded-xl px-4 py-2.5"
             style={{ background: tint(15), border: `1px solid ${brandColor}` }}>
          <ToolIcon className="w-6 h-6" style={{ color: brandColor }} />
          <div>
            <div className="slide-kicker" style={{ color: brandColor }}>{vendor}</div>
            <div className="slide-body font-medium leading-none mt-1">{tool}</div>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-5 w-full gold-line origin-left"
      />

      {/* Body */}
      <div className="mt-6 grid grid-cols-[1fr_1.6fr] gap-6 flex-1 min-h-0">
        {/* Left: goal + time + tip */}
        <div className="flex flex-col gap-4 min-h-0">
          <motion.div
            initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            className="rounded-2xl p-5 gold-border"
            style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}>
            <div className="slide-kicker mb-2" style={{ color: "var(--gold)" }}>Aufgabe</div>
            <div className="slide-body leading-snug">{goal}</div>
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}
            className="rounded-xl px-5 py-3 flex items-center gap-3"
            style={{ background: "color-mix(in oklab, var(--card) 70%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 22%, transparent)" }}>
            <Clock className="w-5 h-5" style={{ color: "var(--gold)" }} />
            <div className="slide-caption">Zeit: <span className="font-medium">{time}</span></div>
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.45 }}
            className="rounded-xl p-4 mt-auto"
            style={{ background: tint(8), border: `1px solid ${brandColor}` }}>
            <div className="flex items-center gap-2 mb-1.5">
              <Lightbulb className="w-5 h-5" style={{ color: brandColor }} />
              <div className="slide-kicker" style={{ color: brandColor }}>Tipp</div>
            </div>
            <div className="slide-caption leading-snug">{tip}</div>
          </motion.div>
        </div>

        {/* Right: prompt */}
        <motion.div
          initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.35 }}
          className="rounded-2xl p-6 flex flex-col min-h-0"
          style={{ background: "color-mix(in oklab, var(--card) 80%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 35%, transparent)" }}>
          <div className="flex items-center gap-3 mb-4">
            <MessageSquare className="w-6 h-6" style={{ color: "var(--gold)" }} />
            <div className="slide-kicker" style={{ color: "var(--gold)" }}>Dein Prompt — kopieren & anpassen</div>
          </div>
          <div className="slide-caption whitespace-pre-line flex-1 overflow-hidden" style={{ lineHeight: 1.5, fontSize: 22 }}>
            {prompt}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

