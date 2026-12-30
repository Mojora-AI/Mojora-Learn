import { useEffect, useState } from "react";
import { motion } from "motion/react";

const scenarios = [
  {
    title: "Sauberes Training",
    desc: "Vielfältige, ausgewogene Daten",
    data: ["🐱 🐱 🐱", "🐶 🐶 🐶", "🐭 🐭 🐭"],
    result: "Erkennt Katze, Hund und Maus zuverlässig.",
    good: true,
  },
  {
    title: "Einseitiges Training",
    desc: "Nur weiße Katzen im Datensatz",
    data: ["🐱 🐱 🐱", "🐱 🐱 🐱", "🐱 🐱 🐱"],
    result: "Schwarze Katze? Das Modell sagt Hund — es hat nie eine andere Farbe gesehen.",
    good: false,
  },
  {
    title: "Verzerrte Daten",
    desc: "Bewerbungs-KI auf alten Lebensläufen trainiert",
    data: ["👨‍💼", "👨‍💼", "👨‍💼"],
    result: "Bevorzugt automatisch Männer — weil sie historisch häufiger eingestellt wurden.",
    good: false,
  },
];

export function DataMattersSlide() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % scenarios.length), 4500);
    return () => clearInterval(t);
  }, []);
  const s = scenarios[i];

  return (
    <div className="w-full h-full px-24 py-20 grid grid-cols-[1fr_1.05fr] gap-14 items-center overflow-hidden">
      <div className="min-w-0">
        <div className="slide-kicker mb-4">Modul 1 · Daten = Persönlichkeit</div>
        <h2 className="slide-title">
          KI ist so gut wie ihre <span className="text-gold-gradient">Daten</span>.
        </h2>
        <p className="slide-body text-muted-foreground mt-5 max-w-[640px]">
          Ein Modell kennt nur, was es gesehen hat. Schlechte, einseitige oder verzerrte
          Daten erzeugen schlechte, einseitige, verzerrte KI — ganz egal wie schlau das Modell ist.
        </p>

        <div className="mt-7 space-y-3">
          <Principle k="Garbage in" v="Garbage out — Müll rein, Müll raus." />
          <Principle k="Bias in"    v="Bias out — Vorurteile werden mitgelernt." />
          <Principle k="Lücken in"  v="Lücken in der Antwort — das Modell halluziniert." />
        </div>

        <div className="mt-6 flex gap-2">
          {scenarios.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: k === i ? 40 : 14,
                background: k === i ? "var(--gold)" : "color-mix(in oklab, var(--gold) 25%, transparent)",
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        key={i}
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-8 min-w-0"
      >
        <div className="flex items-center justify-between mb-5">
          <span
            className="px-3 py-1 rounded-full text-xs uppercase tracking-widest"
            style={{
              background: s.good ? "color-mix(in oklab, var(--gold) 20%, transparent)" : "color-mix(in oklab, #c44 25%, transparent)",
              color: s.good ? "var(--gold)" : "#f88",
              border: `1px solid ${s.good ? "var(--gold)" : "#c44"}`,
            }}
          >
            {s.good ? "✓ Sauber" : "⚠ Problem"}
          </span>
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Beispiel {i + 1}/3</span>
        </div>

        <div className="font-display text-gold-gradient" style={{ fontSize: 32, lineHeight: 1.15 }}>{s.title}</div>
        <div className="slide-caption text-muted-foreground mt-1">{s.desc}</div>

        <div className="mt-6 p-5 rounded-2xl"
             style={{ background: "color-mix(in oklab, var(--background) 60%, transparent)" }}>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Trainingsdaten</div>
          <div className="space-y-2 text-2xl tracking-widest">
            {s.data.map((row, k) => (
              <motion.div key={k} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + k * 0.1 }}>
                {row}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-5 p-4 rounded-2xl border"
             style={{
               borderColor: s.good ? "color-mix(in oklab, var(--gold) 50%, transparent)" : "color-mix(in oklab, #c44 60%, transparent)",
               background: s.good ? "color-mix(in oklab, var(--gold) 8%, transparent)" : "color-mix(in oklab, #c44 8%, transparent)",
             }}>
          <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Was die KI lernt</div>
          <div className="slide-body" style={{ color: s.good ? "var(--gold)" : "#f99" }}>
            {s.result}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Principle({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline gap-4 gold-border rounded-2xl px-5 py-3">
      <span className="font-display text-gold-gradient shrink-0" style={{ fontSize: 20, lineHeight: 1.2 }}>{k}</span>
      <span className="slide-caption text-muted-foreground">{v}</span>
    </div>
  );
}
