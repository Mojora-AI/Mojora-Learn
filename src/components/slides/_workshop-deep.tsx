import { motion } from "motion/react";
import { Sparkles, ListChecks, Lightbulb, Rocket, type LucideIcon } from "lucide-react";

export type WorkshopDeepProps = {
  badge: string;
  tool: string;
  vendor: string;
  brandColor: string;
  ToolIcon: LucideIcon;
  tagline: string;
  highlights: { title: string; text: string }[]; // 3
  steps: string[]; // 4–6
  example: {
    title: string;
    scenario: string;
    prompt: string;
    result: string;
  };
  tips: string[]; // 3
};

export function WorkshopDeepSlide({
  badge, tool, vendor, brandColor, ToolIcon, tagline,
  highlights, steps, example, tips,
}: WorkshopDeepProps) {
  const tint = (pct: number) => `color-mix(in oklab, ${brandColor} ${pct}%, transparent)`;

  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-5">
        <div
          className="w-16 h-16 rounded-2xl grid place-items-center shrink-0"
          style={{ background: tint(18), border: `1px solid ${brandColor}` }}
        >
          <ToolIcon className="w-8 h-8" style={{ color: brandColor }} />
        </div>
        <div className="flex-1">
          <div className="slide-kicker" style={{ color: brandColor }}>{badge} · {vendor}</div>
          <h2 className="slide-title leading-none mt-1">
            {tool} <span className="text-gold-gradient">— Deep Dive</span>
          </h2>
        </div>
        <div className="slide-body italic text-right max-w-[360px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 75%, transparent)" }}>
          „{tagline}"
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-5 w-full gold-line origin-left"
      />

      {/* Body: 2 columns */}
      <div className="mt-6 grid grid-cols-[1fr_1.15fr] gap-7 flex-1 min-h-0">
        {/* LEFT */}
        <div className="flex flex-col gap-5 min-h-0">
          {/* Highlights */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4" style={{ color: brandColor }} />
              <div className="slide-kicker" style={{ color: brandColor }}>Was macht es besonders</div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="rounded-xl p-3"
                  style={{ background: tint(8), border: `1px solid ${tint(40)}` }}
                >
                  <div className="font-medium slide-body leading-tight" style={{ color: brandColor }}>
                    {h.title}
                  </div>
                  <div className="slide-caption mt-1" style={{ lineHeight: 1.35 }}>{h.text}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="flex-1 min-h-0 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <ListChecks className="w-4 h-4" style={{ color: "var(--gold)" }} />
              <div className="slide-kicker">So gehst du Schritt für Schritt vor</div>
            </div>
            <div className="space-y-2 overflow-hidden">
              {steps.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.06 }}
                  className="flex items-start gap-3 p-3 rounded-lg"
                  style={{ background: "color-mix(in oklab, var(--card) 60%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 18%, transparent)" }}
                >
                  <div className="w-7 h-7 rounded-full grid place-items-center shrink-0 font-display"
                       style={{ background: "var(--gold)", color: "var(--ink)", fontSize: 14 }}>
                    {i + 1}
                  </div>
                  <div className="slide-caption" style={{ lineHeight: 1.4 }}>{s}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-4 min-h-0">
          {/* Example */}
          <motion.div
            initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="rounded-2xl p-5 flex-1 min-h-0 flex flex-col"
            style={{ background: tint(6), border: `1px solid ${brandColor}` }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Rocket className="w-4 h-4" style={{ color: brandColor }} />
              <div className="slide-kicker" style={{ color: brandColor }}>Konkretes Beispiel</div>
            </div>
            <div className="slide-body-lg font-medium leading-tight">{example.title}</div>
            <div className="slide-caption mt-2" style={{ lineHeight: 1.45 }}>{example.scenario}</div>

            <div className="mt-3 rounded-lg p-3"
                 style={{ background: "color-mix(in oklab, var(--ink) 35%, transparent)", border: "1px dashed color-mix(in oklab, var(--gold) 35%, transparent)" }}>
              <div className="slide-kicker mb-1" style={{ color: "var(--gold)" }}>Dein Prompt</div>
              <div className="slide-caption whitespace-pre-line font-mono" style={{ lineHeight: 1.4 }}>
                {example.prompt}
              </div>
            </div>

            <div className="mt-3 rounded-lg p-3"
                 style={{ background: tint(12) }}>
              <div className="slide-kicker mb-1" style={{ color: brandColor }}>Was du zurückbekommst</div>
              <div className="slide-caption" style={{ lineHeight: 1.4 }}>{example.result}</div>
            </div>
          </motion.div>

          {/* Tips */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4" style={{ color: "var(--gold)" }} />
              <div className="slide-kicker">Profi-Tipps</div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {tips.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                  className="rounded-lg p-2.5 gold-border"
                  style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}
                >
                  <div className="slide-caption" style={{ lineHeight: 1.35 }}>{t}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
