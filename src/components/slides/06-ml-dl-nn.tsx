import { motion } from "motion/react";

const items = [
  { k: "KI",               v: "Alle Systeme, die intelligentes Verhalten zeigen" },
  { k: "Machine Learning", v: "KI, die aus Daten lernt" },
  { k: "Deep Learning",    v: "ML mit tiefen neuronalen Netzen" },
  { k: "LLMs",             v: "Deep Learning für Sprache (ChatGPT & Co.)" },
];

// Radien (in viewBox-Einheiten, 0–500)
const rings = [
  { r: 230, op: 0.08, label: "KI" },
  { r: 175, op: 0.16, label: "Machine Learning" },
  { r: 120, op: 0.30, label: "Deep Learning" },
  { r: 65,  op: 0.80, label: "LLMs", inner: true },
];

export function MLDLNNSlide() {
  const CX = 250, CY = 250;
  return (
    <div className="w-full h-full px-24 py-20 grid grid-cols-[1.1fr_1fr] gap-16 items-center overflow-hidden">
      {/* Left: text */}
      <div className="min-w-0">
        <div className="slide-kicker mb-4">Modul 1 · Begriffe sortieren</div>
        <h2 className="slide-title">
          KI, ML, DL & <span className="text-gold-gradient">Neuronale Netze</span>
        </h2>
        <p className="slide-body text-muted-foreground mt-5 max-w-[640px]">
          Jedes Konzept ist eine Teilmenge des nächstgrößeren – wie russische Matrjoschka-Puppen.
        </p>

        <div className="mt-8 space-y-3">
          {items.map((it, i) => (
            <motion.div
              key={it.k}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12 }}
              className="gold-border rounded-2xl px-5 py-3"
            >
              <div className="font-display text-gold-gradient" style={{ fontSize: 26, lineHeight: 1.15 }}>
                {it.k}
              </div>
              <div className="slide-caption text-muted-foreground mt-0.5">{it.v}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right: nested circles als SVG – garantiert sauber zentriert */}
      <div className="relative w-full h-full flex items-center justify-center min-w-0">
        <svg
          viewBox="0 0 500 500"
          className="w-full h-auto max-h-full"
          style={{ maxWidth: "min(100%, 70vh)" }}
        >
          <defs>
            {rings.map((ring, i) => (
              <radialGradient key={i} id={`ring-${i}`} cx="50%" cy="35%" r="65%">
                <stop offset="0%"  stopColor={`color-mix(in oklab, var(--gold) ${ring.op * 100}%, transparent)`} />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            ))}
          </defs>

          {/* Kreise (vom Großen zum Kleinen, damit kleinere oben liegen) */}
          {rings.map((ring, i) => (
            <motion.circle
              key={ring.label}
              cx={CX}
              cy={CY}
              r={ring.r}
              fill={`url(#ring-${i})`}
              stroke={`color-mix(in oklab, var(--gold) ${35 + i * 15}%, transparent)`}
              strokeWidth={1}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.25 + i * 0.22, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: `${CX}px ${CY}px` }}
            />
          ))}

          {/* Labels: jeweils knapp innerhalb des Rings am oberen Rand, innerstes Label mittig */}
          {rings.map((ring, i) => {
            // Sitzt innerhalb des eigenen Rings, ~18px unterhalb der oberen Ringlinie
            const y = ring.inner ? CY + 5 : CY - ring.r + 22;
            const fontSize = ring.inner ? 20 : 13;
            return (
              <motion.g
                key={`label-${ring.label}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 + i * 0.18 }}
              >
                {/* Pille-Hintergrund */}
                <rect
                  x={CX - (ring.label.length * fontSize * 0.32 + 14)}
                  y={y - fontSize * 0.9}
                  width={(ring.label.length * fontSize * 0.32 + 14) * 2}
                  height={fontSize * 1.7}
                  rx={fontSize}
                  fill="color-mix(in oklab, var(--background) 85%, transparent)"
                  stroke="color-mix(in oklab, var(--gold) 40%, transparent)"
                  strokeWidth={1}
                />
                <text
                  x={CX}
                  y={y + fontSize * 0.32}
                  textAnchor="middle"
                  fill="var(--gold)"
                  style={{
                    fontSize,
                    letterSpacing: "0.18em",
                    fontFamily: "var(--font-display, serif)",
                    textTransform: "uppercase",
                  }}
                >
                  {ring.label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
