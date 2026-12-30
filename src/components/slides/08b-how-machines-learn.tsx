import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

/**
 * Real (tiny) learning loop: logistic regression with two features.
 * p(Katze) = sigmoid(w1·Ohren + w2·Schnauze + b). Every update is a real gradient step.
 */
type Animal = { emoji: string; name: string; ears: number; snout: number; cat: 0 | 1 };

const DATA: Animal[] = [
  { emoji: "🐱", name: "Katze", ears: 0.9, snout: 0.2, cat: 1 },
  { emoji: "🐶", name: "Hund", ears: 0.3, snout: 0.9, cat: 0 },
  { emoji: "🐈", name: "Katze", ears: 0.8, snout: 0.3, cat: 1 },
  { emoji: "🐕", name: "Hund", ears: 0.5, snout: 0.8, cat: 0 },
  { emoji: "🐈‍⬛", name: "Katze", ears: 0.95, snout: 0.25, cat: 1 },
  { emoji: "🦮", name: "Hund", ears: 0.2, snout: 0.7, cat: 0 },
  { emoji: "😺", name: "Katze", ears: 0.7, snout: 0.15, cat: 1 },
  { emoji: "🐩", name: "Hund", ears: 0.4, snout: 0.6, cat: 0 },
];

const LR = 0.9;
const sig = (z: number) => 1 / (1 + Math.exp(-z));
type Model = { w1: number; w2: number; b: number };
const START: Model = { w1: 0, w2: 0, b: 0 };
const predict = (m: Model, a: Animal) => sig(m.w1 * a.ears + m.w2 * a.snout + m.b);
const accuracy = (m: Model) =>
  DATA.filter((a) => (predict(m, a) >= 0.5 ? 1 : 0) === a.cat).length / DATA.length;

const PHASES = [
  { k: "Beispiel ansehen", v: "Die Maschine bekommt ein Tier – als Zahlen: Wie spitz sind die Ohren? Wie lang ist die Schnauze?" },
  { k: "Raten", v: "Mit ihren aktuellen Reglern (Gewichten) rechnet sie eine Vermutung aus." },
  { k: "Fehler messen", v: "Wir verraten die richtige Antwort. Der Abstand zur Vermutung ist der Fehler." },
  { k: "Regler drehen", v: "Jeder Regler wird ein kleines Stück in die Richtung gedreht, die den Fehler kleiner macht." },
];

export function HowMachinesLearnSlide() {
  const [model, setModel] = useState<Model>(START);
  const [idx, setIdx] = useState(0); // number of examples seen
  const [phase, setPhase] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [fast, setFast] = useState(false);
  const [history, setHistory] = useState<number[]>([accuracy(START)]);
  const [lastDelta, setLastDelta] = useState<Model>({ w1: 0, w2: 0, b: 0 });

  const animal = DATA[idx % DATA.length];
  const p = predict(model, animal);
  const err = Math.abs(animal.cat - p);
  const round = Math.floor(idx / DATA.length) + 1;

  const advance = () => {
    if (phase < 3) {
      if (phase === 2) {
        // compute gradient step (applied on phase 3)
        const g = animal.cat - p;
        const d = { w1: LR * g * animal.ears, w2: LR * g * animal.snout, b: LR * g };
        setLastDelta(d);
        setModel((m) => ({ w1: m.w1 + d.w1, w2: m.w2 + d.w2, b: m.b + d.b }));
      }
      setPhase(phase + 1);
    } else {
      setHistory((h) => [...h, accuracy(model)].slice(-40));
      setIdx(idx + 1);
      setPhase(0);
    }
  };

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(advance, fast ? 260 : 1700);
    return () => clearTimeout(t);
  });

  const reset = () => {
    setModel(START);
    setIdx(0);
    setPhase(0);
    setHistory([accuracy(START)]);
    setLastDelta({ w1: 0, w2: 0, b: 0 });
  };

  const acc = accuracy(model);
  const guessCat = p >= 0.5;
  const showGuess = phase >= 1;
  const showTruth = phase >= 2;

  const curve = useMemo(() => {
    const W = 300, H = 90;
    const n = Math.max(history.length - 1, 24);
    return history
      .map((v, i) => `${i === 0 ? "M" : "L"}${(i / n) * W},${H - v * H}`)
      .join(" ");
  }, [history]);

  return (
    <div className="w-full h-full px-20 py-16 grid grid-cols-[0.9fr_1.1fr] gap-12 items-center overflow-hidden">
      {/* LEFT */}
      <div className="min-w-0">
        <div className="slide-kicker mb-4">Modul 1 · Hinter den Kulissen</div>
        <h2 className="slide-title">
          Wie <span className="text-gold-gradient">lernt</span> eine Maschine?
        </h2>
        <p className="slide-body text-muted-foreground mt-4 max-w-[620px]">
          Niemand schreibt ihr die Regel „Katzen haben spitze Ohren" vor. Sie <em>findet</em> sie selbst –
          durch tausendfaches Raten und Korrigieren.
        </p>

        <div className="mt-6 space-y-2">
          {PHASES.map((s, i) => (
            <motion.div
              key={s.k}
              animate={{
                opacity: phase === i ? 1 : 0.35,
                x: phase === i ? 8 : 0,
                borderColor: phase === i ? "var(--gold)" : "color-mix(in oklab, var(--gold) 15%, transparent)",
                backgroundColor: phase === i ? "color-mix(in oklab, var(--gold) 9%, transparent)" : "transparent",
              }}
              className="flex items-start gap-4 rounded-2xl px-5 py-3 border"
            >
              <span className="font-display text-gold-gradient shrink-0" style={{ fontSize: 24, lineHeight: 1.1 }}>
                {i + 1}
              </span>
              <div>
                <div className="font-semibold text-foreground" style={{ fontSize: 19 }}>{s.k}</div>
                <div className="slide-caption text-muted-foreground">{s.v}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3" style={{ fontSize: 17 }}>
          <button onClick={() => setPlaying(!playing)} className="px-5 py-2 rounded-full bg-gold text-[var(--ink)] font-semibold hover:opacity-90">
            {playing ? "❚❚ Pause" : "▶ Abspielen"}
          </button>
          <button onClick={() => { setPlaying(false); advance(); }} className="px-4 py-2 rounded-full border border-[color-mix(in_oklab,var(--gold)_35%,transparent)] text-gold">
            Schritt →
          </button>
          <button onClick={() => setFast(!fast)} className={`px-4 py-2 rounded-full border border-[color-mix(in_oklab,var(--gold)_35%,transparent)] ${fast ? "bg-[color-mix(in_oklab,var(--gold)_18%,transparent)] text-foreground" : "text-gold"}`}>
            ⏩ Schnell trainieren
          </button>
          <button onClick={reset} className="px-4 py-2 rounded-full text-muted-foreground hover:text-foreground">
            ↺ Neu starten
          </button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="min-w-0 rounded-3xl border border-[color-mix(in_oklab,var(--gold)_20%,transparent)] bg-[color-mix(in_oklab,var(--gold)_4%,transparent)] p-7 space-y-5">
        <div className="flex justify-between slide-caption text-muted-foreground">
          <span>Runde {round} · Beispiel {(idx % DATA.length) + 1}/{DATA.length}</span>
          <span>Gesehene Beispiele: <b className="text-gold">{idx}</b></span>
        </div>

        {/* Example → guess → truth */}
        <div className="grid grid-cols-[150px_1fr] gap-6 items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ x: -60, opacity: 0, rotate: -8 }}
              animate={{ x: 0, opacity: 1, rotate: 0 }}
              exit={{ x: 60, opacity: 0 }}
              className="rounded-2xl border border-gold/40 p-4 text-center"
            >
              <div style={{ fontSize: 64, lineHeight: 1 }}>{animal.emoji}</div>
              <Feature label="Ohren spitz" v={animal.ears} />
              <Feature label="Schnauze lang" v={animal.snout} />
            </motion.div>
          </AnimatePresence>

          <div className="space-y-4">
            <div>
              <div className="slide-caption text-muted-foreground mb-1">Vermutung der Maschine</div>
              <div className="relative h-9 rounded-full overflow-hidden bg-[color-mix(in_oklab,var(--gold)_10%,transparent)]">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-gold"
                  animate={{ width: showGuess ? `${p * 100}%` : "0%" }}
                  transition={{ duration: fast ? 0.15 : 0.6 }}
                />
                <div className="absolute inset-0 flex justify-between items-center px-4 font-semibold" style={{ fontSize: 16 }}>
                  <span className="text-[var(--ink)] mix-blend-normal">🐱 Katze {showGuess ? Math.round(p * 100) : "?"}%</span>
                  <span className="text-foreground">{showGuess ? Math.round((1 - p) * 100) : "?"}% Hund 🐶</span>
                </div>
              </div>
            </div>
            <AnimatePresence>
              {showTruth && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-4" style={{ fontSize: 17 }}>
                  <span className="text-muted-foreground">Richtig wäre: <b className="text-foreground">{animal.name}</b></span>
                  <span className={`px-3 py-1 rounded-full font-semibold ${(guessCat ? 1 : 0) === animal.cat ? "bg-[color-mix(in_oklab,#4ade80_20%,transparent)] text-[#16a34a]" : "bg-[color-mix(in_oklab,#ef4444_20%,transparent)] text-[#ef4444]"}`}>
                    {(guessCat ? 1 : 0) === animal.cat ? "✓ getroffen" : "✗ daneben"}
                  </span>
                  <span className="text-muted-foreground">Fehler: <b className="text-gold">{Math.round(err * 100)}%</b></span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Weights as dials */}
        <div>
          <div className="slide-caption text-muted-foreground mb-2">
            Die „Regler" im Kopf der Maschine {phase === 3 && <span className="text-gold">– werden jetzt gedreht</span>}
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Dial label="Wichtigkeit Ohren" v={model.w1} d={phase === 3 ? lastDelta.w1 : 0} hint="+ spricht für Katze" />
            <Dial label="Wichtigkeit Schnauze" v={model.w2} d={phase === 3 ? lastDelta.w2 : 0} hint="− spricht für Hund" />
            <Dial label="Grundneigung" v={model.b} d={phase === 3 ? lastDelta.b : 0} hint="Startpunkt" />
          </div>
        </div>

        {/* Progress curve */}
        <div className="grid grid-cols-[1fr_auto] gap-6 items-end">
          <div>
            <div className="slide-caption text-muted-foreground mb-1">Trefferquote auf allen 8 Tieren</div>
            <svg viewBox="-4 -4 308 98" className="w-full h-[90px]">
              <line x1="0" y1="45" x2="300" y2="45" stroke="var(--muted-foreground)" strokeOpacity="0.3" strokeDasharray="4 4" />
              <path d={curve} fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="text-right">
            <motion.div key={acc} initial={{ scale: 1.25 }} animate={{ scale: 1 }} className="font-display text-gold-gradient" style={{ fontSize: 52, lineHeight: 1 }}>
              {Math.round(acc * 100)}%
            </motion.div>
            <div className="slide-caption text-muted-foreground">{acc === 1 ? "Regel gelernt!" : "lernt noch …"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Feature({ label, v }: { label: string; v: number }) {
  return (
    <div className="mt-2 text-left">
      <div className="text-muted-foreground" style={{ fontSize: 12 }}>{label}</div>
      <div className="h-2 rounded-full bg-[color-mix(in_oklab,var(--gold)_12%,transparent)]">
        <div className="h-full rounded-full bg-gold" style={{ width: `${v * 100}%` }} />
      </div>
    </div>
  );
}

function Dial({ label, v, d, hint }: { label: string; v: number; d: number; hint: string }) {
  const angle = Math.max(-135, Math.min(135, v * 30));
  return (
    <div className="rounded-2xl border border-[color-mix(in_oklab,var(--gold)_18%,transparent)] p-3 flex items-center gap-3">
      <svg viewBox="-30 -30 60 60" className="w-14 h-14 shrink-0">
        <circle r="24" fill="none" stroke="var(--gold)" strokeOpacity="0.25" strokeWidth="4" />
        <motion.g animate={{ rotate: angle }} transition={{ type: "spring", stiffness: 120, damping: 14 }}>
          <line x1="0" y1="0" x2="0" y2="-20" stroke="var(--gold)" strokeWidth="4" strokeLinecap="round" />
        </motion.g>
        <circle r="4" fill="var(--gold)" />
      </svg>
      <div className="min-w-0">
        <div className="text-foreground font-semibold truncate" style={{ fontSize: 14 }}>{label}</div>
        <div className="text-gold font-mono" style={{ fontSize: 15 }}>
          {v >= 0 ? "+" : ""}{v.toFixed(2)}
          {d !== 0 && <span className="ml-1 text-muted-foreground">({d > 0 ? "↑" : "↓"}{Math.abs(d).toFixed(2)})</span>}
        </div>
        <div className="text-muted-foreground" style={{ fontSize: 11 }}>{hint}</div>
      </div>
    </div>
  );
}
