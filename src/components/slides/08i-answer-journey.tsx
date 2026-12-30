import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

/* „Vom Enter-Drücken zur Antwort" – jeder Schritt mit eigener Animation.
   Alle Zahlen sind vereinfachte Beispielwerte für den Unterricht. */

type Step = { emoji: string; title: string; where: string; explain: string };

const STEPS: Step[] = [
  { emoji: "⌨️", title: "Du drückst Enter", where: "auf deinem Handy",
    explain: "Deine Frage wird verschlüsselt über das Internet zu einem Rechenzentrum geschickt. Dort stehen tausende spezielle Grafikchips (GPUs)." },
  { emoji: "📦", title: "Das Paket wird gepackt", where: "beim Anbieter",
    explain: "Deine Frage reist nicht allein: Unsichtbare Regeln des Anbieters (Systemprompt) und der bisherige Chat kommen dazu. Das Modell sieht alles zusammen." },
  { emoji: "🧩", title: "Zerlegen in Tokens", where: "im Modell",
    explain: "Der ganze Text wird in kleine Stücke (Tokens) zerlegt. Jedes Stück bekommt eine Nummer – denn Computer rechnen nur mit Zahlen." },
  { emoji: "🧠", title: "Durch viele Schichten rechnen", where: "auf den GPUs",
    explain: "Die Zahlen laufen durch viele Schichten. Jede Schicht schaut, welche Wörter zusammengehören, und verfeinert die Bedeutung." },
  { emoji: "🎲", title: "Wort für Wort antworten", where: "im Modell",
    explain: "Am Ende stehen Wahrscheinlichkeiten für das nächste Token. Eines wird gewählt, angehängt – und alles wird neu gerechnet. Darum „tippt“ die Antwort." },
  { emoji: "✅", title: "Prüfen & anzeigen", where: "zurück zu dir",
    explain: "Filter prüfen die Antwort auf verbotene Inhalte, dann wird sie Stück für Stück zu dir gestreamt. Aber: Sicher klingen heißt nicht, dass es stimmt!" },
];

const QUESTION = "Erkläre Photosynthese für Kinder";

function Chip({ children, delay = 0, tone = "gold" }: { children: ReactNode; delay?: number; tone?: "gold" | "muted" | "red" }) {
  const c = tone === "red" ? "#e0655a" : tone === "muted" ? "var(--muted-foreground)" : "var(--gold)";
  return (
    <motion.span initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay }}
      className="rounded-xl px-4 py-2 slide-caption border inline-block"
      style={{ borderColor: `color-mix(in oklab, ${c} 50%, transparent)` }}>
      {children}
    </motion.span>
  );
}

function SendVisual() {
  return (
    <div className="flex-1 flex items-center justify-between gap-6">
      <div className="glass rounded-3xl p-5 w-[260px] text-center">
        <div style={{ fontSize: 56 }}>📱</div>
        <div className="slide-caption mt-2">„{QUESTION}“</div>
        <motion.div initial={{ scale: 1 }} animate={{ scale: [1, 0.9, 1] }} transition={{ delay: 0.4, duration: 0.4 }}
          className="mt-3 rounded-full px-4 py-1 slide-caption inline-block" style={{ background: "var(--gold)", color: "var(--background)" }}>
          Enter ⏎
        </motion.div>
      </div>
      <div className="relative flex-1 h-16">
        <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed" style={{ borderColor: "color-mix(in oklab, var(--gold) 40%, transparent)" }} />
        <motion.div className="absolute top-1/2 -translate-y-1/2" style={{ fontSize: 40 }}
          initial={{ left: "0%" }} animate={{ left: ["0%", "85%"] }} transition={{ delay: 0.9, duration: 1.8, repeat: Infinity, repeatDelay: 0.8 }}>
          ✉️🔒
        </motion.div>
        <div className="absolute -bottom-6 w-full text-center slide-caption text-muted-foreground">Internet · verschlüsselt</div>
      </div>
      <div className="glass rounded-3xl p-5 w-[230px] text-center">
        <div style={{ fontSize: 56 }}>🏢</div>
        <div className="slide-caption mt-2">Rechenzentrum</div>
        <div className="flex justify-center gap-1 mt-2">
          {Array.from({ length: 6 }).map((_, k) => (
            <motion.div key={k} className="w-4 h-6 rounded" style={{ background: "var(--gold)" }}
              animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1, delay: k * 0.15, repeat: Infinity }} />
          ))}
        </div>
        <div className="slide-caption text-muted-foreground mt-1">GPUs</div>
      </div>
    </div>
  );
}

function PackVisual() {
  const parts = [
    { label: "📋 Systemprompt", text: "„Du bist ein hilfreicher Assistent. Antworte freundlich …“", note: "unsichtbar für dich" },
    { label: "💬 Bisheriger Chat", text: "„Ich bin 10 Jahre alt.“ – „Cool! Wie kann ich helfen?“", note: "Gedächtnis im Gespräch" },
    { label: "❓ Deine Frage", text: `„${QUESTION}“`, note: "das, was du getippt hast" },
  ];
  return (
    <div className="flex-1 flex flex-col justify-center gap-3">
      {parts.map((p, k) => (
        <motion.div key={p.label} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + k * 0.9 }}
          className="rounded-2xl px-5 py-3 border" style={{ borderColor: k === 2 ? "var(--gold)" : "color-mix(in oklab, var(--gold) 30%, transparent)" }}>
          <div className="flex justify-between slide-caption"><b>{p.label}</b><span className="text-muted-foreground">{p.note}</span></div>
          <div className="slide-caption text-muted-foreground mt-1">{p.text}</div>
        </motion.div>
      ))}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }}
        className="text-center slide-caption text-gold-gradient font-semibold">📦 = alles zusammen geht ins Modell</motion.div>
    </div>
  );
}

const TOKENS = [["Er", 1830], ["klä", 7214], ["re", 265], [" Photo", 9921], ["synth", 41077], ["ese", 1056], [" für", 2391], [" Kinder", 15473]] as const;

function TokenVisual() {
  return (
    <div className="flex-1 flex flex-col justify-center gap-6">
      <div className="slide-caption text-muted-foreground">1. Text → Stücke</div>
      <div className="flex flex-wrap gap-2">
        {TOKENS.map(([t], k) => <Chip key={k} delay={0.2 + k * 0.25}>{t.replace(" ", "␣")}</Chip>)}
      </div>
      <div className="slide-caption text-muted-foreground">2. Stücke → Zahlen</div>
      <div className="flex flex-wrap gap-2">
        {TOKENS.map(([, n], k) => <Chip key={k} delay={2.4 + k * 0.2} tone="muted"><span className="font-mono">{n}</span></Chip>)}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.2 }} className="slide-caption text-gold-gradient">
        „Photosynthese“ ist selten → wird in 3 Stücke zerlegt.
      </motion.div>
    </div>
  );
}

function LayersVisual() {
  const [layer, setLayer] = useState(0);
  const N = 8;
  useEffect(() => { const t = setInterval(() => setLayer((l) => (l + 1) % (N + 2)), 550); return () => clearInterval(t); }, []);
  const labels = ["Wörter", "Grammatik", "Satzbau", "Bedeutung", "Thema: Pflanzen", "Zielgruppe: Kind", "Antwortplan", "nächstes Wort"];
  return (
    <div className="flex-1 flex flex-col justify-center gap-2">
      {labels.map((l, k) => {
        const on = k < layer;
        return (
          <div key={l} className="flex items-center gap-4">
            <span className="slide-caption text-muted-foreground w-[110px]">Schicht {k + 1}</span>
            <motion.div className="h-7 rounded-lg flex-1" animate={{ opacity: on ? 1 : 0.15, scaleX: on ? 1 : 0.6 }}
              style={{ background: "var(--gold)", transformOrigin: "left" }} />
            <span className="slide-caption w-[230px]" style={{ opacity: on ? 1 : 0.3 }}>{l}</span>
          </div>
        );
      })}
      <div className="slide-caption text-muted-foreground mt-2">Echte Modelle haben oft dutzende bis über hundert Schichten – hier vereinfacht 8.</div>
    </div>
  );
}

const ANSWER = ["Pflanzen", "machen", "aus", "Sonnenlicht", "ihr", "eigenes", "Essen", "."];
const CANDS: Record<number, [string, number][]> = {
  0: [["Pflanzen", 64], ["Bäume", 18], ["Die", 12], ["Blätter", 6]],
  3: [["Sonnenlicht", 58], ["Licht", 30], ["Wasser", 8], ["Luft", 4]],
  6: [["Essen", 52], ["Futter", 25], ["Zucker", 18], ["Brot", 5]],
};

function StreamVisual() {
  const [n, setN] = useState(0);
  useEffect(() => { const t = setInterval(() => setN((x) => (x >= ANSWER.length + 2 ? 0 : x + 1)), 1200); return () => clearInterval(t); }, []);
  const key = [0, 3, 6].filter((k) => k <= n).pop() ?? 0;
  const cands = CANDS[key];
  return (
    <div className="flex-1 flex flex-col justify-center gap-5">
      <div className="gold-border rounded-2xl px-5 py-4 min-h-[90px]">
        <div className="slide-caption text-muted-foreground mb-1">🤖 Antwort</div>
        <div className="slide-caption flex flex-wrap gap-x-2">
          {ANSWER.slice(0, n).map((w, k) => <motion.span key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{w}</motion.span>)}
          {n < ANSWER.length && <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}>▌</motion.span>}
        </div>
      </div>
      <div className="slide-caption text-muted-foreground">Kandidaten für das nächste Wort (Beispiel nach „…{ANSWER[key - 1] ?? "Start"}“):</div>
      {cands.map(([w, p], k) => (
        <div key={w + key} className="flex items-center gap-3">
          <span className="slide-caption w-[150px]">{w}</span>
          <motion.div initial={{ width: 0 }} animate={{ width: `${p * 0.8}%` }} transition={{ duration: 0.6, delay: k * 0.1 }}
            className="h-6 rounded" style={{ background: k === 0 ? "var(--gold)" : "color-mix(in oklab, var(--gold) 35%, transparent)" }} />
          <span className="slide-caption text-muted-foreground">{p} %{k === 0 ? " 🎲 gewählt" : ""}</span>
        </div>
      ))}
      <div className="slide-caption text-muted-foreground">Nach jedem Wort beginnt die Rechnung von vorn – mit dem neuen Wort dabei.</div>
    </div>
  );
}

function CheckVisual() {
  return (
    <div className="flex-1 flex flex-col justify-center gap-4">
      <div className="flex items-center gap-4">
        <Chip>🤖 Antwort</Chip><span className="slide-caption">→</span>
        <Chip delay={0.6}>🛡️ Filter: erlaubt?</Chip>
        <motion.span initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4 }} style={{ fontSize: 34 }}>✅</motion.span>
        <span className="slide-caption">→</span><Chip delay={1.8}>📱 bei dir</Chip>
      </div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.4 }} className="glass rounded-2xl px-5 py-4">
        <div className="slide-caption">„Pflanzen machen aus Sonnenlicht ihr eigenes Essen.“</div>
        <div className="slide-caption text-muted-foreground mt-1">⏱ Gesamtzeit oft nur 1–3 Sekunden</div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }} className="flex flex-wrap gap-3">
        <Chip tone="red">⚠️ klingt sicher ≠ stimmt</Chip>
        <Chip tone="red">⚠️ kein Nachschlagen – nur Wahrscheinlichkeit</Chip>
        <Chip tone="red">🔍 wichtige Fakten selbst prüfen</Chip>
      </motion.div>
    </div>
  );
}

const VISUALS = [SendVisual, PackVisual, TokenVisual, LayersVisual, StreamVisual, CheckVisual];

export function AnswerJourneySlide() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((s) => (s + 1) % STEPS.length), 9000);
    return () => clearInterval(t);
  }, [playing, i]);
  const s = STEPS[i];
  const V = VISUALS[i];
  const go = (k: number) => { setI(k); setPlaying(false); };

  return (
    <div className="w-full h-full px-24 pt-16 pb-28 grid grid-cols-[1fr_1.2fr] gap-14 overflow-hidden">
      <div className="min-w-0 flex flex-col">
        <div className="slide-kicker mb-4">Modul 1 · Die Reise einer Antwort</div>
        <h2 className="slide-title">Vom Enter-Drücken zur <span className="text-gold-gradient">Antwort</span></h2>
        <p className="slide-body text-muted-foreground mt-4 max-w-[680px]">
          6 Schritte in ca. 2 Sekunden – am Beispiel „{QUESTION}“.
        </p>
        <div className="mt-5 space-y-2">
          {STEPS.map((st, k) => (
            <motion.button key={st.title} onClick={() => go(k)}
              animate={{ opacity: k === i ? 1 : k < i ? 0.7 : 0.4, x: k === i ? 8 : 0 }}
              className="w-full text-left flex items-center gap-4 rounded-2xl px-5 py-2.5 border"
              style={{ borderColor: k === i ? "var(--gold)" : "color-mix(in oklab, var(--gold) 20%, transparent)" }}>
              <span style={{ fontSize: 26 }}>{k < i ? "✔️" : st.emoji}</span>
              <span className="slide-caption flex-1">{k + 1}. {st.title}</span>
              <span className="slide-caption text-muted-foreground">{st.where}</span>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="glass rounded-3xl p-9 min-w-0 flex flex-col">
        <div className="h-1.5 rounded-full mb-5" style={{ background: "color-mix(in oklab, var(--gold) 15%, transparent)" }}>
          <motion.div className="h-full rounded-full" style={{ background: "var(--gold)" }} animate={{ width: `${((i + 1) / STEPS.length) * 100}%` }} />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }} className="flex-1 flex flex-col min-h-0">
            <div className="slide-subtitle text-gold-gradient">Schritt {i + 1}: {s.title}</div>
            <p className="slide-caption text-muted-foreground mt-2">{s.explain}</p>
            <div className="flex-1 min-h-0 mt-4 flex flex-col"><V /></div>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-between items-center mt-6">
          <button disabled={i === 0} onClick={() => go(i - 1)} className="gold-border rounded-full px-5 py-2 slide-caption disabled:opacity-30">← Zurück</button>
          <div className="flex items-center gap-3">
            <button onClick={() => setPlaying((p) => !p)} className="gold-border rounded-full px-5 py-2 slide-caption">{playing ? "⏸ Pause" : "▶ Abspielen"}</button>
            <span className="slide-caption text-muted-foreground">{i + 1} / {STEPS.length}</span>
          </div>
          <button disabled={i === STEPS.length - 1} onClick={() => go(i + 1)} className="gold-border rounded-full px-5 py-2 slide-caption disabled:opacity-30">Weiter →</button>
        </div>
        <div className="slide-caption text-muted-foreground mt-3 text-center opacity-70">
          Vereinfachte Beispielwerte (Token-Nummern, Prozente) – keine echten Werte eines bestimmten Modells.
        </div>
      </div>
    </div>
  );
}
