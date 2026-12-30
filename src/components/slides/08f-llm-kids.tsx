import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

// Illustrative Lernwerte – keine echten Token-IDs, Koordinaten oder Modellausgaben
const TOKENS = [
  { t: "Die", id: 8143, x: 18, y: 78 },
  { t: " Katze", id: 31520, x: 70, y: 30 },
  { t: " jag", id: 4410, x: 44, y: 60 },
  { t: "t", id: 83, x: 50, y: 70 },
  { t: " die", id: 2073, x: 22, y: 84 },
  { t: " Maus", id: 27701, x: 78, y: 40 },
  { t: ",", id: 11, x: 10, y: 90 },
  { t: " weil", id: 6721, x: 30, y: 72 },
  { t: " sie", id: 1953, x: 62, y: 46 },
];
const EXTRA = [
  { t: "Hund", x: 76, y: 22 },
  { t: "Tiger", x: 64, y: 18 },
  { t: "Auto", x: 14, y: 20 },
  { t: "Bus", x: 22, y: 14 },
];
// Wie stark achtet ein Token auf die anderen (illustrativ)
const ATTN: Record<number, number[]> = {
  8: [0.05, 0.62, 0.08, 0.02, 0.03, 0.14, 0.01, 0.05, 0],
  3: [0.05, 0.45, 0.35, 0, 0.04, 0.11, 0, 0, 0],
  5: [0.03, 0.2, 0.38, 0.06, 0.28, 0, 0, 0, 0],
};
const NEXT = [
  { t: "Hunger", p: 54 },
  { t: "fressen", p: 21 },
  { t: "schneller", p: 12 },
  { t: "spielen", p: 8 },
];

const STAGES = [
  { e: "🧩", k: "Zerlegen", v: "Der Text wird in Tokens geschnitten – ganze Wörter, Wortstücke oder Satzzeichen. „jagt“ wird hier zu „jag“ + „t“." },
  { e: "🔢", k: "Zu Zahlen", v: "Jedes Token bekommt eine feste Nummer aus dem Wörterbuch des Modells. Ab jetzt rechnet die KI nur noch mit Zahlen." },
  { e: "🗺️", k: "Bedeutungs-Karte", v: "Jede Nummer wird zu einem Punkt auf einer riesigen Karte. Ähnliche Bedeutung = nah beieinander: Katze bei Tiger, Auto bei Bus." },
  { e: "👀", k: "Aufmerksamkeit", v: "Jedes Token schaut auf die anderen: Wer gehört zu mir? „sie“ achtet stark auf „Katze“ – so weiß das Modell, wer gemeint ist." },
  { e: "🎯", k: "Nächstes Wort", v: "Aus allem zusammen berechnet das Modell, welches Token als nächstes passt – und hängt es an." },
];

export function LLMTokensKidsSlide() {
  const [stage, setStage] = useState(0);
  const [auto, setAuto] = useState(true);
  const [focus, setFocus] = useState(8);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setStage((s) => (s + 1) % STAGES.length), 5200);
    return () => clearTimeout(t);
  }, [stage, auto]);

  const go = (i: number) => { setAuto(false); setStage(i); };
  const attn = ATTN[focus] ?? ATTN[8];

  return (
    <div className="w-full h-full px-20 pt-12 pb-20 flex flex-col overflow-hidden">
      <div className="slide-kicker mb-3">Modul 1 · LLM kinderleicht</div>
      <div className="flex items-end justify-between gap-8">
        <h2 className="slide-title">Wie liest ein <span className="text-gold-gradient">LLM?</span></h2>
        <div className="flex gap-3 pb-2">
          <button onClick={() => go(Math.max(0, stage - 1))} className="rounded-full border border-border px-5 py-2 text-xl hover:bg-secondary/50">← Zurück</button>
          <button onClick={() => setAuto(!auto)} className="rounded-full border border-border px-5 py-2 text-xl hover:bg-secondary/50">{auto ? "⏸ Pause" : "▶ Abspielen"}</button>
          <button onClick={() => go((stage + 1) % STAGES.length)} className="rounded-full gold-border px-5 py-2 text-xl hover:bg-secondary/50">Weiter →</button>
        </div>
      </div>

      {/* Stufen-Leiste */}
      <div className="mt-6 grid grid-cols-5 gap-3">
        {STAGES.map((s, i) => (
          <button key={s.k} onClick={() => go(i)}
            className={`relative rounded-2xl px-4 py-3 text-left border transition ${i === stage ? "gold-border bg-secondary/50" : i < stage ? "border-border opacity-80" : "border-border opacity-40 hover:opacity-80"}`}>
            <div className="text-2xl font-display"><span className="mr-2">{s.e}</span>{i + 1} · {s.k}</div>
            {i === stage && auto && (
              <motion.div key={stage} className="absolute left-0 bottom-0 h-1 rounded-full bg-primary"
                initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 5.2, ease: "linear" }} />
            )}
          </button>
        ))}
      </div>

      <div className="mt-6 flex-1 min-h-0 grid grid-cols-[1fr_2.1fr] gap-10">
        <AnimatePresence mode="wait">
          <motion.div key={stage} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}
            className="rounded-3xl border border-border bg-secondary/30 p-8 flex flex-col">
            <div className="text-7xl">{STAGES[stage].e}</div>
            <div className="font-display text-gold-gradient text-4xl mt-4">{STAGES[stage].k}</div>
            <p className="slide-body mt-4 leading-snug">{STAGES[stage].v}</p>
            {stage === 3 && <p className="mt-auto text-xl text-muted-foreground">👉 Klick rechts auf „sie“, „t“ oder „Maus“.</p>}
            <p className="mt-auto pt-4 text-lg text-muted-foreground">Alle Zahlen sind vereinfachte Beispielwerte.</p>
          </motion.div>
        </AnimatePresence>

        <div className="relative rounded-3xl border border-border bg-card/40 p-8 flex flex-col">
          {/* Token-Zeile – immer sichtbar, verändert sich je Stufe */}
          {stage !== 2 && (
            <div className="flex flex-wrap gap-3 justify-center">
              {TOKENS.map((tk, i) => {
                const w = stage === 3 ? attn[i] : 0;
                const isFocus = stage === 3 && i === focus;
                return (
                  <motion.button key={i} layout
                    onClick={() => stage === 3 && ATTN[i] && setFocus(i)}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0, scale: isFocus ? 1.1 : 1 }}
                    transition={{ delay: stage === 0 ? i * 0.25 : 0 }}
                    className={`rounded-xl px-4 py-3 border-2 font-mono text-3xl flex flex-col items-center min-w-[90px] ${isFocus ? "border-primary bg-primary text-primary-foreground" : stage === 3 && ATTN[i] ? "border-primary/60 cursor-pointer" : "border-border"}`}
                    style={stage === 3 && !isFocus ? { backgroundColor: `color-mix(in oklab, var(--primary) ${Math.round(w * 90)}%, transparent)` } : undefined}>
                    <span className="whitespace-pre">{tk.t.replace(" ", "␣")}</span>
                    {stage === 1 && (
                      <motion.span initial={{ opacity: 0, rotateX: 90 }} animate={{ opacity: 1, rotateX: 0 }} transition={{ delay: 0.3 + i * 0.2 }}
                        className="text-xl text-gold-gradient mt-1">{tk.id}</motion.span>
                    )}
                    {stage === 3 && !isFocus && <span className="text-base mt-1 opacity-80">{Math.round(w * 100)}%</span>}
                  </motion.button>
                );
              })}
              {stage === 4 && (
                <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.4, type: "spring" }}
                  className="rounded-xl px-4 py-3 border-2 border-primary bg-primary text-primary-foreground font-mono text-3xl">␣Hunger</motion.div>
              )}
            </div>
          )}

          {stage === 0 && (
            <div className="mt-auto text-center">
              <div className="text-2xl text-muted-foreground">Original: „Die Katze jagt die Maus, weil sie …“</div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }} className="slide-body mt-4">
                = <span className="text-gold-gradient font-display text-4xl">9 Tokens</span> · ␣ steht für ein Leerzeichen
              </motion.div>
            </div>
          )}

          {stage === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} className="mt-auto text-center">
              <div className="font-mono text-3xl text-gold-gradient">[8143, 31520, 4410, 83, 2073, 27701, 11, 6721, 1953]</div>
              <div className="text-2xl text-muted-foreground mt-3">So „sieht“ das Modell deinen Satz.</div>
            </motion.div>
          )}

          {stage === 2 && (
            <div className="relative flex-1">
              <div className="absolute inset-0 rounded-2xl border border-dashed border-border" />
              <div className="absolute left-[56%] top-[8%] w-[32%] h-[44%] rounded-full bg-primary/10 border border-primary/30" />
              <div className="absolute left-[60%] top-[3%] text-lg text-muted-foreground">Tiere</div>
              <div className="absolute left-[6%] top-[6%] w-[24%] h-[24%] rounded-full bg-secondary/60" />
              <div className="absolute left-[8%] top-[3%] text-lg text-muted-foreground">Fahrzeuge</div>
              <div className="absolute left-[4%] top-[62%] w-[34%] h-[34%] rounded-full bg-secondary/60" />
              <div className="absolute left-[6%] top-[96%] text-lg text-muted-foreground">kleine Füllwörter</div>
              {[...TOKENS.map((t) => ({ t: t.t.trim(), x: t.x, y: t.y, own: true })), ...EXTRA.map((e) => ({ ...e, own: false }))].map((p, i) => (
                <motion.div key={i}
                  initial={{ left: "50%", top: "50%", opacity: 0, scale: 0 }}
                  animate={{ left: `${p.x}%`, top: `${p.y}%`, opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 80 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2">
                  <span className={`w-4 h-4 rounded-full ${p.own ? "bg-primary" : "bg-muted-foreground"}`} />
                  <span className={`text-2xl ${p.own ? "font-semibold" : "text-muted-foreground"}`}>{p.t}</span>
                </motion.div>
              ))}
            </div>
          )}

          {stage === 3 && (
            <div className="mt-auto text-center slide-body">
              „<span className="text-gold-gradient">{TOKENS[focus].t.trim()}</span>“ achtet am meisten auf „
              <span className="text-gold-gradient">{TOKENS[attn.indexOf(Math.max(...attn))].t.trim()}</span>“
              <div className="text-xl text-muted-foreground mt-2">Je goldener ein Kästchen, desto mehr Aufmerksamkeit bekommt es.</div>
            </div>
          )}

          {stage === 4 && (
            <div className="mt-8 space-y-4">
              {NEXT.map((n, i) => (
                <div key={n.t} className="flex items-center gap-4">
                  <div className="w-44 text-right font-mono text-2xl">{n.t}</div>
                  <div className="flex-1 h-10 rounded-full bg-secondary/60 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${n.p}%` }} transition={{ delay: 0.3 + i * 0.3, duration: 0.8 }}
                      className={`h-full rounded-full ${i === 0 ? "bg-primary" : "bg-muted-foreground/50"}`} />
                  </div>
                  <div className="w-20 text-2xl text-gold-gradient">{n.p}%</div>
                </div>
              ))}
              <div className="text-xl text-muted-foreground text-center pt-2">Danach beginnt alles von vorne – Token für Token.</div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 text-xl text-muted-foreground text-center">
        💡 Wie die Autovervollständigung am Handy – nur mit einer Bedeutungs-Karte aus Millionen Texten.
      </div>
    </div>
  );
}
