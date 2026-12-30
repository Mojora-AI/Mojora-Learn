import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Illustrative Beispielwerte – keine echten Modellausgaben
const PROMPT = ["Mein", " Hund", " spielt", " gern", " im"];
const ROUNDS = [
  { pick: 0, c: [{ t: " Garten", p: 46 }, { t: " Park", p: 31 }, { t: " Schnee", p: 9 }, { t: " Wasser", p: 6 }] },
  { pick: 0, c: [{ t: " mit", p: 52 }, { t: ",", p: 18 }, { t: " und", p: 15 }, { t: ".", p: 11 }] },
  { pick: 0, c: [{ t: " seinem", p: 58 }, { t: " dem", p: 17 }, { t: " einem", p: 14 }, { t: " mir", p: 8 }] },
  { pick: 1, c: [{ t: " Ball", p: 49 }, { t: " Stock", p: 27 }, { t: " Spielzeug", p: 15 }, { t: " Freund", p: 7 }] },
  { pick: 0, c: [{ t: ".", p: 81 }, { t: " und", p: 9 }, { t: "!", p: 6 }, { t: ",", p: 3 }] },
];

const STEPS = [
  { k: "1 · Zerlegen", v: "Der Text wird in Tokens zerlegt – kleine Wortstücke. Jedes Token ist für das Modell eine Zahl." },
  { k: "2 · Vorhersagen", v: "Das Modell schaut auf ALLE bisherigen Tokens und berechnet für jedes mögliche nächste Token eine Wahrscheinlichkeit." },
  { k: "3 · Auswählen", v: "Ein Token wird gezogen – meist ein sehr wahrscheinliches, manchmal bewusst ein anderes. Darum klingt jede Antwort etwas anders." },
  { k: "4 · Anhängen & wiederholen", v: "Das Token kommt ans Ende – und alles beginnt von vorn. Das Modell plant nicht den ganzen Satz im Voraus." },
];

export function LLMSlide() {
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState(0);
  const [auto, setAuto] = useState(true);
  const done = round >= ROUNDS.length;

  const next = () => {
    if (done) { setRound(0); setPhase(0); return; }
    if (phase < 3) setPhase(phase + 1);
    else { setRound(round + 1); setPhase(round + 1 >= ROUNDS.length ? 3 : 1); }
  };

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(next, done ? 4500 : phase === 0 ? 2600 : phase === 1 ? 2400 : 1800);
    return () => clearTimeout(t);
  });

  const generated = ROUNDS.slice(0, phase === 3 && !done ? round + 1 : round).map((r) => r.c[r.pick].t);
  const cur = ROUNDS[Math.min(round, ROUNDS.length - 1)];
  const tokens = [...PROMPT, ...generated];
  const activeStep = done ? 3 : phase;

  return (
    <div className="w-full h-full px-20 py-16 grid grid-cols-[1fr_1.2fr] gap-12 items-center overflow-hidden">
      <div className="min-w-0">
        <div className="slide-kicker mb-4">Modul 1 · Large Language Models</div>
        <h2 className="slide-title">So „denkt" ein <span className="text-gold-gradient">LLM</span></h2>
        <p className="slide-body text-muted-foreground mt-4 max-w-[680px]">
          Ein LLM macht im Kern nur eins: <span className="text-gold-gradient">das nächste Token vorhersagen</span> – immer wieder.
        </p>

        <div className="mt-6 space-y-2.5">
          {STEPS.map((st, i) => (
            <button key={st.k}
              onClick={() => { setAuto(false); setPhase(i); if (done) setRound(0); }}
              className={`w-full text-left rounded-2xl px-5 py-3 border transition ${
                i === activeStep ? "gold-border bg-secondary/40" : "border-transparent opacity-45 hover:opacity-80"}`}>
              <div className="font-display text-gold-gradient text-2xl">{st.k}</div>
              <AnimatePresence initial={false}>
                {i === activeStep && (
                  <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} className="slide-caption text-muted-foreground mt-1 overflow-hidden">
                    {st.v}
                  </motion.p>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <button onClick={() => setAuto((a) => !a)} className="slide-chrome px-5 py-2 rounded-full gold-border hover:bg-secondary/40">
            {auto ? "⏸ Pause" : "▶ Abspielen"}</button>
          <button onClick={() => { setAuto(false); next(); }} className="slide-chrome px-5 py-2 rounded-full gold-border hover:bg-secondary/40">
            Nächster Schritt →</button>
          <button onClick={() => { setRound(0); setPhase(0); }} className="slide-chrome px-5 py-2 rounded-full gold-border hover:bg-secondary/40">
            ↺ Neu</button>
        </div>
      </div>

      {/* Live-Demo */}
      <div className="glass rounded-3xl p-8 min-w-0 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <span className="slide-kicker">Live-Vorhersage</span>
          <span className="slide-badge rounded-full gold-border px-4 py-1.5 text-muted-foreground">
            {done ? "Fertig ✓" : `Durchlauf ${round + 1} von ${ROUNDS.length}`}
          </span>
        </div>

        {/* Token-Kette */}
        <div className="rounded-2xl p-5 min-h-[150px] flex flex-wrap gap-2 content-start"
          style={{ background: "color-mix(in oklab, var(--background) 60%, transparent)" }}>
          {tokens.map((t, i) => {
            const isPrompt = i < PROMPT.length;
            const isNew = !isPrompt && i === tokens.length - 1 && phase === 3;
            return (
              <motion.span key={i + t} layout
                initial={{ opacity: 0, y: isPrompt ? 0 : -40, scale: isPrompt ? 1 : 1.3 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: isPrompt && round === 0 && phase === 0 ? i * 0.25 : 0, type: "spring", stiffness: 260, damping: 20 }}
                className="slide-body rounded-lg px-3 py-1 whitespace-pre"
                style={{
                  border: "1px solid color-mix(in oklab, var(--gold) " + (phase === 0 && round === 0 ? 70 : isPrompt ? 20 : 50) + "%, transparent)",
                  background: isNew ? "color-mix(in oklab, var(--gold) 30%, transparent)" : isPrompt ? "transparent" : "color-mix(in oklab, var(--gold) 12%, transparent)",
                  color: isPrompt ? "var(--muted-foreground)" : "var(--foreground)",
                }}>
                {t}
              </motion.span>
            );
          })}
          {!done && (
            <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 0.9, repeat: Infinity }}
              className="slide-body rounded-lg px-3 py-1 border border-dashed" style={{ borderColor: "var(--gold)", color: "var(--gold)" }}>
              ?
            </motion.span>
          )}
        </div>

        {/* Wahrscheinlichkeiten */}
        <div className="min-h-[250px]">
          <div className="slide-caption text-muted-foreground mb-3">
            {done ? "Satz fertig – ein Satzende-Token beendet die Antwort." : phase === 0 ? "Gleich: Was kommt als Nächstes?" : "Wahrscheinlichkeiten für das nächste Token"}
          </div>
          <AnimatePresence mode="wait">
            {!done && phase >= 1 && (
              <motion.div key={round} className="space-y-3" exit={{ opacity: 0, x: 30 }}>
                {cur.c.map((row, i) => {
                  const picked = phase >= 2 && i === cur.pick;
                  return (
                    <motion.div key={row.t} className="flex items-center gap-4"
                      initial={{ opacity: 0, x: -10 }} animate={{ opacity: phase >= 2 && !picked ? 0.35 : 1, x: 0, scale: picked ? 1.04 : 1 }}
                      transition={{ delay: phase === 1 ? i * 0.1 : 0 }}>
                      <span className="slide-body w-44 truncate">{/^[.,!]$/.test(row.t) ? `„${row.t}“` : row.t.trim()}</span>
                      <div className="flex-1 h-4 rounded-full bg-secondary/60 overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${row.p}%` }}
                          transition={{ delay: 0.2 + i * 0.1, duration: 0.8 }}
                          className="h-full rounded-full"
                          style={{ background: picked ? "linear-gradient(90deg, var(--gold-deep), var(--gold-soft))" : "color-mix(in oklab, var(--gold) 40%, transparent)" }} />
                      </div>
                      <span className="slide-caption w-16 text-right tabular-nums">{row.p}%</span>
                      <span className="w-10 text-2xl">{picked ? "🎲" : ""}</span>
                    </motion.div>
                  );
                })}
                {phase >= 2 && cur.pick !== 0 && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="slide-caption" style={{ color: "var(--gold)" }}>
                    Diesmal wurde nicht das Wahrscheinlichste gezogen – so entsteht Abwechslung.
                  </motion.p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="slide-chrome text-muted-foreground">Prozentwerte sind vereinfachte Beispielwerte zur Veranschaulichung.</p>
      </div>
    </div>
  );
}
