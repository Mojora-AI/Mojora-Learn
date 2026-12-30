import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

/* Einheitlicher Schritt-für-Schritt-Rahmen für die LLM-Erklärfolien:
   links nummerierte Schritte (✔ wenn erledigt), rechts Fortschrittsbalken,
   „Schritt N: Titel“, Erklärung und eine Animation; Auto-Play + Pause. */

export type KidStep = {
  emoji: string;
  title: string;
  text: string;
  visual: string[];
  /** optionale eigene Animation statt der Standard-Kette */
  scene?: ReactNode;
};

/** Standard-Animation: die Stichworte erscheinen nacheinander als Kette, das aktive leuchtet. */
export function ChainScene({ emoji, items }: { emoji: string; items: string[] }) {
  const [hot, setHot] = useState(0);
  useEffect(() => {
    setHot(0);
    const t = setInterval(() => setHot((h) => (h + 1) % (items.length + 1)), 1100);
    return () => clearInterval(t);
  }, [items]);
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-6">
      <motion.div initial={{ scale: 0.5, rotate: -15 }} animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200 }} style={{ fontSize: 76, lineHeight: 1 }}>{emoji}</motion.div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {items.map((v, k) => (
          <div key={k} className="flex items-center gap-3">
            {k > 0 && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + k * 0.5 }}
                className="slide-caption" style={{ color: "var(--gold)" }}>→</motion.span>
            )}
            <motion.span
              initial={{ opacity: 0, y: 14, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: hot === k + 1 ? 1.08 : 1 }}
              transition={{ delay: hot ? 0 : 0.3 + k * 0.5 }}
              className="rounded-xl px-4 py-2 slide-caption border"
              style={{
                borderColor: "var(--gold)",
                background: hot === k + 1 ? "color-mix(in oklab, var(--gold) 22%, transparent)" : "transparent",
              }}
            >{v}</motion.span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KidStepsSlide({
  kicker, title, highlight, intro, analogy, steps, note,
}: {
  kicker: string; title: string; highlight: string; intro: string; analogy: string; steps: KidStep[]; note?: string;
}) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((s) => (s + 1) % steps.length), 9000);
    return () => clearInterval(t);
  }, [playing, i, steps.length]);
  const s = steps[i];
  const go = (k: number) => { setI(k); setPlaying(false); };

  return (
    <div className="w-full h-full px-24 pt-16 pb-28 grid grid-cols-[1fr_1.2fr] gap-14 overflow-hidden">
      <div className="min-w-0 flex flex-col">
        <div className="slide-kicker mb-4">{kicker}</div>
        <h2 className="slide-title">{title} <span className="text-gold-gradient">{highlight}</span></h2>
        <p className="slide-body text-muted-foreground mt-4 max-w-[680px]">{intro}</p>
        <div className="mt-5 gold-border rounded-2xl px-5 py-3 slide-caption">
          <span style={{ color: "var(--gold)" }}>Stell dir vor: </span>{analogy}
        </div>
        <div className="mt-5 space-y-2">
          {steps.map((st, k) => (
            <motion.button key={st.title} onClick={() => go(k)}
              animate={{ opacity: k === i ? 1 : k < i ? 0.7 : 0.4, x: k === i ? 8 : 0 }}
              className="w-full text-left flex items-center gap-4 rounded-2xl px-5 py-2.5 border"
              style={{ borderColor: k === i ? "var(--gold)" : "color-mix(in oklab, var(--gold) 20%, transparent)" }}>
              <span style={{ fontSize: 26 }}>{k < i ? "✔️" : st.emoji}</span>
              <span className="slide-caption">{k + 1}. {st.title}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="glass rounded-3xl p-9 min-w-0 flex flex-col">
        <div className="h-1.5 rounded-full mb-5" style={{ background: "color-mix(in oklab, var(--gold) 15%, transparent)" }}>
          <motion.div className="h-full rounded-full" style={{ background: "var(--gold)" }}
            animate={{ width: `${((i + 1) / steps.length) * 100}%` }} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }} className="flex-1 flex flex-col min-h-0">
            <div className="slide-subtitle text-gold-gradient">Schritt {i + 1}: {s.title}</div>
            <p className="slide-caption text-muted-foreground mt-2">{s.text}</p>
            <div className="flex-1 min-h-0 mt-4 flex flex-col">
              {s.scene ?? <ChainScene emoji={s.emoji} items={s.visual} />}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-between items-center mt-6">
          <button disabled={i === 0} onClick={() => go(i - 1)}
            className="gold-border rounded-full px-5 py-2 slide-caption disabled:opacity-30">← Zurück</button>
          <div className="flex items-center gap-3">
            <button onClick={() => setPlaying((p) => !p)} className="gold-border rounded-full px-5 py-2 slide-caption">
              {playing ? "⏸ Pause" : "▶ Abspielen"}
            </button>
            <span className="slide-caption text-muted-foreground">{i + 1} / {steps.length}</span>
          </div>
          <button disabled={i === steps.length - 1} onClick={() => go(i + 1)}
            className="gold-border rounded-full px-5 py-2 slide-caption disabled:opacity-30">Weiter →</button>
        </div>
        {note && <div className="slide-caption text-muted-foreground mt-3 text-center opacity-70">{note}</div>}
      </div>
    </div>
  );
}
