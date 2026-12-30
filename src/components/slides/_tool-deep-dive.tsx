import { motion } from "motion/react";
import { Database, Cpu, Calendar, Star, Lightbulb, MessageSquare, type LucideIcon } from "lucide-react";

export type ToolDeepDiveProps = {
  name: string;
  vendor: string;
  brandColor: string;
  Icon: LucideIcon;
  /** 4 short facts — max ~6 words each */
  facts: { data: string; size: string; born: string; special: string };
  /** 3 practical examples — title + concrete prompt */
  examples: { title: string; prompt: string }[];
};

export function ToolDeepDive({ name, vendor, brandColor, Icon, facts, examples }: ToolDeepDiveProps) {
  const tint = (pct: number) => `color-mix(in oklab, ${brandColor} ${pct}%, transparent)`;

  const factRows: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Database, label: "Trainiert mit", value: facts.data },
    { icon: Cpu,      label: "Grösse",        value: facts.size },
    { icon: Calendar, label: "Entstanden",    value: facts.born },
    { icon: Star,     label: "Besonders",     value: facts.special },
  ];

  return (
    <div className="w-full h-full px-28 py-24 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl grid place-items-center shrink-0"
             style={{ background: tint(18), border: `1px solid ${brandColor}` }}>
          <Icon className="w-8 h-8" style={{ color: brandColor }} />
        </div>
        <div>
          <div className="slide-kicker">{vendor}</div>
          <h2 className="slide-title leading-none mt-1">{name}</h2>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-8 w-[240px] gold-line origin-left"
      />

      {/* Body */}
      <div className="mt-12 grid grid-cols-2 gap-16 flex-1 min-h-0">
        {/* Facts */}
        <div className="space-y-6">
          {factRows.map((f, i) => (
            <motion.div key={f.label}
              initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.1 }}
              className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-xl grid place-items-center shrink-0 mt-1"
                   style={{ background: tint(12), border: `1px solid ${tint(40)}` }}>
                <f.icon className="w-6 h-6" style={{ color: brandColor }} />
              </div>
              <div>
                <div className="slide-kicker" style={{ color: brandColor }}>{f.label}</div>
                <div className="slide-body-lg mt-1">{f.value}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Examples */}
        <div className="rounded-2xl p-8 gold-border flex flex-col"
             style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}>
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="w-7 h-7" style={{ color: "var(--gold)" }} />
            <div className="slide-kicker" style={{ color: "var(--gold)" }}>So nutzt du es konkret</div>
          </div>

          <div className="space-y-5 flex-1">
            {examples.map((ex, i) => (
              <motion.div key={ex.title}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12 }}
                className="rounded-xl p-5"
                style={{ background: "color-mix(in oklab, var(--card) 75%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 22%, transparent)" }}>
                <div className="slide-body font-medium">{ex.title}</div>
                <div className="flex items-start gap-3 mt-3">
                  <MessageSquare className="w-5 h-5 mt-1 shrink-0" style={{ color: brandColor }} />
                  <div className="slide-caption text-muted-foreground italic">„{ex.prompt}“</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
