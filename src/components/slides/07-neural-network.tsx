import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Konkretes Lernbeispiel: Ist das Tier eine Katze oder ein Hund?
const INPUTS = ["Spitze Ohren", "Schnurrhaare", "Bellt"];
const HIDDEN1 = ["Katzen-Gesicht", "Hunde-Laut", "Fell-Muster", "Größe"];
const HIDDEN2 = ["Spricht für Katze", "Spricht für Hund", "Unsicher", "Mischsignal"];
const OUTPUTS = ["Katze", "Hund"];

// Feste „gelernte" Gewichte (vereinfacht) – positiv = verstärkt, negativ = dämpft
const W1 = [
  [2.4, -0.6, 0.8, 0.2],
  [2.0, -0.8, 1.0, -0.4],
  [-2.2, 3.0, 0.2, 0.6],
];
const B1 = [-1.2, -0.8, -0.6, -0.3];
const W2 = [
  [2.8, -1.6, -0.4, 0.6],
  [-1.8, 3.0, -0.2, 0.4],
  [0.6, 0.4, 0.2, 0.8],
  [0.1, 0.3, 0.6, -0.2],
];
const B2 = [-1.0, -1.2, -0.4, -0.3];
const W3 = [
  [3.2, -2.4],
  [-2.6, 3.2],
  [0.2, 0.2],
  [0.4, -0.3],
];
const B3 = [-0.3, -0.4];

const sig = (z: number) => 1 / (1 + Math.exp(-z));
const layerOut = (x: number[], w: number[][], b: number[]) =>
  b.map((bj, j) => sig(x.reduce((s, xi, i) => s + xi * w[i][j], bj)));

const STEPS = [
  { t: "1 · Eingabe", d: "Die KI bekommt Merkmale als Zahlen: 1 = ja, 0 = nein. Mehr ‚sieht' sie nicht." },
  { t: "2 · Gewichte", d: "Jede Verbindung hat ein Gewicht. Gold verstärkt das Signal, Rot bremst es. Diese Gewichte hat die KI im Training gelernt." },
  { t: "3 · Erste Muster", d: "Jedes Neuron rechnet: Eingaben × Gewichte addieren. Ist die Summe groß, ‚feuert' es und leuchtet hell." },
  { t: "4 · Komplexere Muster", d: "Die nächste Schicht kombiniert die Muster: ‚Katzen-Gesicht' + ‚kein Bellen' → spricht für Katze." },
  { t: "5 · Ausgabe", d: "Am Ende steht eine Wahrscheinlichkeit – keine Gewissheit. Die KI rät sehr gut, aber sie rät." },
];

export function NeuralNetworkSlide() {
  const [x, setX] = useState<number[]>([1, 1, 0]);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), step === 4 ? 4200 : 2800);
    return () => clearTimeout(t);
  }, [auto, step]);

  const h1 = useMemo(() => layerOut(x, W1, B1), [x]);
  const h2 = useMemo(() => layerOut(h1, W2, B2), [h1]);
  const outRaw = useMemo(() => layerOut(h2, W3, B3), [h2]);
  const out = useMemo(() => {
    const s = outRaw[0] + outRaw[1];
    return outRaw.map((v) => v / s);
  }, [outRaw]);

  const layers = [x, h1, h2, out];
  const labels = [INPUTS, HIDDEN1, HIDDEN2, OUTPUTS];
  const weights = [W1, W2, W3];

  const VW = 760, VH = 460;
  const lx = [150, 340, 520, 670];
  const pos = layers.map((l) =>
    l.map((_, i) => VH / 2 - 10 + (i - (l.length - 1) / 2) * 92)
  );

  // Welche Schicht ist bereits „berechnet"?
  const litLayer = step === 0 ? 0 : step === 1 ? 0 : step === 2 ? 1 : step === 3 ? 2 : 3;
  const flowing = step >= 2 ? step - 2 : -1; // Index der gerade fließenden Gewichtsschicht

  const toggle = (i: number) => {
    setX((p) => p.map((v, j) => (j === i ? (v ? 0 : 1) : v)));
    setAuto(false);
    setStep(4);
  };

  const winner = out[0] >= out[1] ? 0 : 1;

  return (
    <div className="w-full h-full px-20 py-14 grid grid-cols-[1fr_1.45fr] gap-10 items-start">
      <div>
        <div className="slide-kicker mb-3">Modul 1 · Wie KI lernt</div>
        <h2 className="slide-title">So denkt ein <span className="text-gold-gradient">neuronales Netz</span></h2>
        <p className="slide-body mt-4 max-w-[680px] opacity-80">
          Beispiel: Die KI soll erkennen, ob ein Tier eine <b>Katze</b> oder ein <b>Hund</b> ist.
        </p>

        {/* Schritt-Liste */}
        <div className="mt-6 space-y-2">
          {STEPS.map((s, i) => (
            <button
              key={s.t}
              onClick={() => { setStep(i); setAuto(false); }}
              className={`w-full text-left rounded-2xl px-5 py-3 transition border ${
                i === step ? "gold-border bg-white/5" : "border-transparent opacity-50 hover:opacity-80"
              }`}
            >
              <div className="font-display text-2xl text-gold-gradient">{s.t}</div>
              <AnimatePresence initial={false}>
                {i === step && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="slide-caption mt-1 overflow-hidden"
                  >
                    {s.d}
                  </motion.p>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <button onClick={() => { setStep((s) => Math.max(0, s - 1)); setAuto(false); }}
            className="slide-chrome px-5 py-2 rounded-full gold-border hover:bg-white/5">← Zurück</button>
          <button onClick={() => setAuto((a) => !a)}
            className="slide-chrome px-5 py-2 rounded-full gold-border hover:bg-white/5">{auto ? "⏸ Pause" : "▶ Abspielen"}</button>
          <button onClick={() => { setStep((s) => Math.min(4, s + 1)); setAuto(false); }}
            className="slide-chrome px-5 py-2 rounded-full gold-border hover:bg-white/5">Weiter →</button>
        </div>
      </div>

      <div>
        <svg viewBox={`0 0 ${VW} ${VH}`} className="w-full h-auto">
          <defs>
            <radialGradient id="nnOn">
              <stop offset="0%" stopColor="oklch(0.95 0.1 88)" />
              <stop offset="100%" stopColor="oklch(0.7 0.15 75)" />
            </radialGradient>
          </defs>

          {/* Verbindungen */}
          {weights.map((w, li) =>
            w.flatMap((row, i) =>
              row.map((wt, j) => {
                const x1 = lx[li], y1 = pos[li][i], x2 = lx[li + 1], y2 = pos[li + 1][j];
                const showW = step >= 1;
                const signal = layers[li][i] * wt;
                const pos_ = wt >= 0;
                const color = pos_ ? "oklch(0.82 0.14 82)" : "oklch(0.65 0.2 25)";
                const isFlow = flowing === li;
                const strength = Math.min(1, Math.abs(signal) / 2.5);
                return (
                  <g key={`${li}-${i}-${j}`}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2}
                      stroke={showW ? color : "oklch(0.6 0.02 70)"}
                      strokeWidth={showW ? 0.6 + Math.abs(wt) * 1.1 : 1}
                      opacity={showW ? (isFlow || litLayer > li ? 0.25 + strength * 0.7 : 0.25) : 0.15}
                      style={{ transition: "all .6s" }} />
                    {isFlow && strength > 0.05 && (
                      <motion.circle
                        key={`p-${step}-${x.join("")}`}
                        r={2.5 + strength * 4}
                        fill={color}
                        initial={{ cx: x1, cy: y1, opacity: 0 }}
                        animate={{ cx: x2, cy: y2, opacity: [0, 1, 1, 0] }}
                        transition={{ duration: 1.6, ease: "easeInOut", repeat: auto ? 0 : Infinity, repeatDelay: 0.4 }}
                      />
                    )}
                  </g>
                );
              })
            )
          )}

          {/* Neuronen */}
          {layers.map((l, li) =>
            l.map((v, i) => {
              const lit = li <= litLayer;
              const act = lit ? v : 0;
              const isOut = li === 3;
              const r = isOut ? 30 : 24;
              return (
                <g key={`n-${li}-${i}`}
                  onClick={() => li === 0 && toggle(i)}
                  style={{ cursor: li === 0 ? "pointer" : "default" }}>
                  <circle cx={lx[li]} cy={pos[li][i]} r={r}
                    fill="oklch(0.25 0.02 70)" stroke="oklch(0.82 0.14 82 / 0.6)" strokeWidth={1.2} />
                  <motion.circle cx={lx[li]} cy={pos[li][i]} r={r}
                    fill="url(#nnOn)"
                    animate={{ opacity: act, scale: lit ? 1 : 0.6 }}
                    transition={{ duration: 0.7 }}
                    style={{ transformOrigin: `${lx[li]}px ${pos[li][i]}px`, filter: act > 0.6 ? "drop-shadow(0 0 10px oklch(0.85 0.14 82))" : undefined }} />
                  <text x={lx[li]} y={pos[li][i] + 5} textAnchor="middle"
                    style={{ fontSize: isOut ? 15 : 13, fontWeight: 700 }}
                    fill={act > 0.5 ? "oklch(0.2 0.02 70)" : "oklch(0.92 0.02 80)"}>
                    {lit ? (li === 0 ? v : isOut ? `${Math.round(v * 100)}%` : v.toFixed(2)) : "?"}
                  </text>
                  <text
                    x={li === 0 ? lx[li] - r - 8 : li === 3 ? lx[li] + r + 8 : lx[li]}
                    y={li === 0 || li === 3 ? pos[li][i] + 5 : pos[li][i] + r + 15}
                    textAnchor={li === 0 ? "end" : li === 3 ? "start" : "middle"}
                    style={{ fontSize: li === 0 || li === 3 ? 13 : 10.5 }}
                    fill="oklch(0.75 0.03 75)">
                    {labels[li][i]}
                  </text>
                </g>
              );
            })
          )}
        </svg>

        {/* Ergebnis + Eingaben */}
        <div className="mt-2 grid grid-cols-[1fr_auto] gap-6 items-center">
          <div className="flex flex-wrap gap-3">
            {INPUTS.map((n, i) => (
              <button key={n} onClick={() => toggle(i)}
                className={`slide-chrome px-5 py-2 rounded-full gold-border transition ${x[i] ? "bg-white/10" : "opacity-50"}`}>
                {x[i] ? "✓" : "✗"} {n}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {step === 4 && (
              <motion.div key={winner + x.join("")}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                className="rounded-2xl gold-border px-6 py-3 text-center">
                <div className="slide-chrome opacity-70">Antwort der KI</div>
                <div className="font-display text-4xl text-gold-gradient">
                  {winner === 0 ? "🐱 Katze" : "🐶 Hund"} · {Math.round(out[winner] * 100)}%
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <p className="slide-caption opacity-60 mt-3">
          Tipp: Merkmale an- und ausschalten – das Netz rechnet sofort neu. Probiere „Bellt“ + „Schnurrhaare“: Die KI wird unsicher.
        </p>
      </div>
    </div>
  );
}
