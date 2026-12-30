import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

const sentence = "Die Katze sitzt auf der Matte.";
const tokens = ["Die", "Katze", "sitzt", "auf", "der", "Matte", "."];

export function LLMInternalsSlide() {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setPhase((p) => (p + 1) % 4), 3500);
    return () => clearInterval(t);
  }, []);

  const phases = [
    { k: "1 · Tokenisieren", v: "Der Text wird in kleine Bausteine zerlegt — sogenannte Tokens." },
    { k: "2 · Embeddings",   v: "Jedes Token wird in eine Liste aus Zahlen übersetzt — das ist seine Bedeutung." },
    { k: "3 · Attention",    v: "Das Modell schaut, welche Wörter zueinander gehören (Katze ↔ sitzt)." },
    { k: "4 · Vorhersage",   v: "Aus all dem berechnet es das nächste wahrscheinlichste Token." },
  ];

  return (
    <div className="w-full h-full px-24 py-20 grid grid-cols-[1fr_1.1fr] gap-14 items-center overflow-hidden">
      <div className="min-w-0">
        <div className="slide-kicker mb-4">Modul 1 · Unter der Haube</div>
        <h2 className="slide-title">
          Was passiert <span className="text-gold-gradient">im LLM</span>?
        </h2>
        <p className="slide-body text-muted-foreground mt-5 max-w-[640px]">
          ChatGPT sieht keinen Text — es sieht Zahlen. In Sekundenbruchteilen läuft Wort für
          Wort dieselbe Pipeline aus 4 Schritten:
        </p>

        <div className="mt-7 space-y-3">
          {phases.map((p, i) => (
            <motion.div
              key={p.k}
              animate={{
                opacity: phase === i ? 1 : 0.4,
                x: phase === i ? 6 : 0,
                borderColor: phase === i ? "var(--gold)" : "color-mix(in oklab, var(--gold) 25%, transparent)",
              }}
              transition={{ duration: 0.4 }}
              className="flex items-start gap-4 rounded-2xl px-5 py-3 border"
            >
              <span className="font-display text-gold-gradient shrink-0" style={{ fontSize: 20, lineHeight: 1.2 }}>
                {p.k}
              </span>
              <span className="slide-caption text-muted-foreground">{p.v}</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="glass rounded-3xl p-7 min-w-0">
        <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Eingabe</div>
        <div className="slide-body mb-6 italic" style={{ color: "var(--muted-foreground)" }}>
          {sentence}
        </div>

        <AnimatePresence mode="wait">
          {phase === 0 && <Tokens key="t" />}
          {phase === 1 && <Embeddings key="e" />}
          {phase === 2 && <Attention key="a" />}
          {phase === 3 && <Prediction key="p" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Phase({ children, label }: { children: ReactNode; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
    >
      <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--gold)" }}>{label}</div>
      {children}
    </motion.div>
  );
}

function Tokens() {
  return (
    <Phase label="Tokens">
      <div className="flex flex-wrap gap-2">
        {tokens.map((t, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            className="px-4 py-2 rounded-xl gold-border font-display"
            style={{ fontSize: 22, color: "var(--gold)" }}
          >
            {t}
          </motion.span>
        ))}
      </div>
      <div className="mt-4 text-xs text-muted-foreground italic">
        Jedes Token bekommt eine eindeutige ID (z.B. Katze → 4 829).
      </div>
    </Phase>
  );
}

function Embeddings() {
  return (
    <Phase label="Embeddings · Bedeutung als Zahlen">
      <div className="space-y-2.5">
        {tokens.slice(0, 4).map((t, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3"
          >
            <span className="font-display text-gold-gradient w-24" style={{ fontSize: 18 }}>{t}</span>
            <span className="text-muted-foreground">→</span>
            <span className="font-mono text-xs tabular-nums" style={{ color: "var(--gold)" }}>
              [{Array.from({ length: 8 }).map((_, k) =>
                ((Math.sin(i * 7 + k) * 0.7).toFixed(2))
              ).join(", ")}, …]
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 text-xs text-muted-foreground italic">
        Ähnliche Wörter ergeben ähnliche Zahlen. Katze liegt nah bei Hund, weit weg von Auto.
      </div>
    </Phase>
  );
}

function Attention() {
  const pairs: [number, number, number][] = [
    [2, 1, 0.85],
    [2, 5, 0.72],
    [2, 3, 0.45],
  ];
  return (
    <Phase label="Attention · Wer schaut auf wen?">
      <div className="relative h-44">
        <div className="absolute top-0 left-0 right-0 flex justify-between">
          {tokens.map((t, i) => (
            <span key={i} className="font-display"
                  style={{ fontSize: 16, color: i === 2 ? "var(--gold)" : "var(--muted-foreground)" }}>
              {t}
            </span>
          ))}
        </div>
        <svg viewBox="0 0 700 140" className="absolute inset-x-0 top-7 w-full h-32">
          {pairs.map(([from, to, strength], k) => {
            const xFrom = (from / (tokens.length - 1)) * 680 + 10;
            const xTo = (to / (tokens.length - 1)) * 680 + 10;
            return (
              <motion.path
                key={k}
                d={`M ${xFrom} 10 Q ${(xFrom + xTo) / 2} ${60 + k * 25} ${xTo} 10`}
                fill="none"
                stroke="var(--gold)"
                strokeWidth={strength * 3}
                strokeOpacity={strength}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.2 + k * 0.2, duration: 0.7 }}
              />
            );
          })}
        </svg>
      </div>
      <div className="mt-2 text-xs text-muted-foreground italic">
        Sitzt achtet stark auf Katze (wer?) und Matte (wo?) — so versteht es den Satz.
      </div>
    </Phase>
  );
}

function Prediction() {
  const probs = [
    { t: "Matte", p: 64 },
    { t: "Couch", p: 18 },
    { t: "Wiese", p: 10 },
    { t: "Treppe", p: 5 },
  ];
  return (
    <Phase label="Vorhersage · Die Katze sitzt auf der …">
      <div className="space-y-2.5">
        {probs.map((row, i) => (
          <motion.div key={row.t} className="flex items-center gap-3"
            initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.1 }}>
            <span className="slide-caption w-24">{row.t}</span>
            <div className="flex-1 h-2.5 rounded-full bg-secondary/60 overflow-hidden">
              <motion.div
                initial={{ width: 0 }} animate={{ width: `${row.p}%` }}
                transition={{ delay: 0.25 + i * 0.1, duration: 0.7 }}
                className="h-full rounded-full"
                style={{
                  background: i === 0
                    ? "linear-gradient(90deg, var(--gold-deep), var(--gold-soft))"
                    : "color-mix(in oklab, var(--gold) 30%, transparent)",
                }}
              />
            </div>
            <span className="slide-caption w-12 text-right tabular-nums"
                  style={{ color: i === 0 ? "var(--gold)" : "var(--muted-foreground)" }}>
              {row.p}%
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 text-xs text-muted-foreground italic">
        Das Modell wählt das wahrscheinlichste Wort — und beginnt die Schleife von vorn.
      </div>
    </Phase>
  );
}
