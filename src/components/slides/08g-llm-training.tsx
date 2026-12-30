import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ------------------------------------------------------------------ */
/*  „Die 3 Schulstufen eines LLM" – interaktive Erklär-Animation       */
/*  Alle Zahlen/Balken sind vereinfachte Beispielwerte für den         */
/*  Unterricht – keine echten Messwerte eines bestimmten Modells.      */
/* ------------------------------------------------------------------ */

type Stage = {
  emoji: string;
  title: string;
  explain: string;
};

const STAGES: Stage[] = [
  {
    emoji: "📚",
    title: "Vortraining: alles lesen",
    explain:
      "Das Modell liest riesige Textmengen und übt millionenfach nur eines: das nächste Wort zu erraten. Rechts siehst du, wie es einen Satz Stück für Stück weiterschreibt.",
  },
  {
    emoji: "🔧",
    title: "Aus Fehlern lernen",
    explain:
      "Rät es falsch, wird der Fehler gemessen und Millionen winziger „Stellschrauben“ (Parameter) werden ein kleines Stück gedreht. Rechts: Der Fehler sinkt mit jedem Durchlauf.",
  },
  {
    emoji: "🧑‍🏫",
    title: "Feintuning: der Lehrer zeigt's",
    explain:
      "Menschen schreiben Beispiel-Fragen mit guten Antworten. So lernt das Modell, wie ein hilfreicher Assistent antwortet – statt einfach nur Text fortzusetzen.",
  },
  {
    emoji: "👍",
    title: "Feedback: Noten geben",
    explain:
      "Menschen bewerten Antworten mit Daumen hoch oder runter (RLHF). Gute, hilfreiche Antworten werden belohnt – rechts siehst du zwei Antworten im Vergleich.",
  },
  {
    emoji: "🚀",
    title: "Fertig: der Chatbot",
    explain:
      "Jetzt kann das Modell antworten. Aber Achtung: Es weiß nur, was in den Trainingsdaten stand – sein Wissen hat ein Ablaufdatum und es kann sich Dinge ausdenken.",
  },
];

/* ---------- Stufe 1: Vortraining – Wort für Wort vorhersagen -------- */

const SENTENCE = ["Der", "Hund", "spielt", "im", "Garten", "mit", "dem", "Ball"];

function PretrainingVisual({ active }: { active: boolean }) {
  const [shown, setShown] = useState(1);
  useEffect(() => {
    if (!active) return;
    setShown(1);
    const t = setInterval(() => setShown((s) => (s >= SENTENCE.length ? 1 : s + 1)), 1100);
    return () => clearInterval(t);
  }, [active]);

  const next = SENTENCE[shown]; // das Wort, das als Nächstes „erraten“ wird

  return (
    <div className="flex-1 flex flex-col justify-center gap-6">
      <div className="slide-caption text-muted-foreground">Das Modell sieht den Satzanfang und rät das nächste Wort:</div>
      <div className="flex flex-wrap gap-2 items-center">
        {SENTENCE.slice(0, shown).map((w, k) => (
          <motion.span
            key={k}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg px-3 py-1.5 slide-caption border"
            style={{ borderColor: "color-mix(in oklab, var(--gold) 35%, transparent)" }}
          >
            {w}
          </motion.span>
        ))}
        {next && (
          <motion.span
            key={shown}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-lg px-3 py-1.5 slide-caption gold-border font-semibold"
            style={{ color: "var(--gold)", borderStyle: "dashed" }}
          >
            {next}?
          </motion.span>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        {["Billionen Wörter gelesen", "tausende Grafikchips", "Wochen bis Monate Training"].map((v) => (
          <span key={v} className="gold-border rounded-xl px-4 py-2 slide-caption" style={{ color: "var(--gold)" }}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Stufe 2: Fehler sinkt, Stellschrauben drehen sich -------- */

function ErrorLearningVisual({ active }: { active: boolean }) {
  const [round, setRound] = useState(0);
  const ROUNDS = 8;
  useEffect(() => {
    if (!active) return;
    setRound(0);
    const t = setInterval(() => setRound((r) => (r >= ROUNDS ? 0 : r + 1)), 900);
    return () => clearInterval(t);
  }, [active]);

  // vereinfachte Beispielkurve: Fehler sinkt von 92 % auf 8 %
  const error = Math.round(92 * Math.pow(0.72, round));
  const dials = useMemo(() => [0.8, 0.35, 0.6, 0.15, 0.5], []);

  return (
    <div className="flex-1 flex flex-col justify-center gap-6">
      <div className="flex items-end gap-6">
        <div className="flex-1">
          <div className="slide-caption text-muted-foreground mb-2">
            Fehler nach {round * 125} Übungsrunden (Beispielwerte):
          </div>
          <div className="h-4 rounded-full overflow-hidden" style={{ background: "color-mix(in oklab, var(--gold) 12%, transparent)" }}>
            <motion.div
              className="h-full rounded-full"
              animate={{ width: `${error}%` }}
              transition={{ duration: 0.6 }}
              style={{ background: error > 50 ? "#e0655a" : "var(--gold)" }}
            />
          </div>
          <div className="slide-caption mt-2 font-semibold" style={{ color: error > 50 ? "#e0655a" : "var(--gold)" }}>
            Fehler: {error} %
          </div>
        </div>
      </div>
      <div>
        <div className="slide-caption text-muted-foreground mb-3">Die Stellschrauben (Parameter) drehen sich bei jedem Fehler ein Stück:</div>
        <div className="flex gap-4">
          {dials.map((base, k) => (
            <div key={k} className="flex flex-col items-center gap-2">
              <motion.div
                className="w-12 h-12 rounded-full gold-border flex items-center justify-center"
                animate={{ rotate: round * 45 + base * 90 }}
                transition={{ type: "spring", stiffness: 120 }}
              >
                <div className="w-1 h-5 rounded-full" style={{ background: "var(--gold)" }} />
              </motion.div>
              <span className="slide-caption text-muted-foreground">P{k + 1}</span>
            </div>
          ))}
          <div className="slide-caption text-muted-foreground self-center ml-2">… in Wahrheit: Milliarden davon</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Stufe 3: Feintuning – Lehrer-Beispiele ------------------ */

const TEACHER_EXAMPLES = [
  { q: "Erkläre Fotosynthese einfach.", a: "Pflanzen machen aus Licht, Wasser und CO₂ ihren „Zucker“ – wie ein Solar-Koch." },
  { q: "Fasse diesen Text in 2 Sätzen zusammen.", a: "Klar! Satz 1 … Satz 2 …" },
  { q: "Hilf mir bei einer Matheaufgabe.", a: "Schritt 1: … Schritt 2: …" },
];

function FinetuningVisual({ active }: { active: boolean }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (!active) return;
    setIdx(0);
    const t = setInterval(() => setIdx((i) => (i + 1) % TEACHER_EXAMPLES.length), 2600);
    return () => clearInterval(t);
  }, [active]);

  const ex = TEACHER_EXAMPLES[idx];
  return (
    <div className="flex-1 flex flex-col justify-center gap-5">
      <div className="slide-caption text-muted-foreground">
        Menschen schreiben tausende Beispiele vor – Frage und gute Antwort:
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.35 }}
          className="space-y-3"
        >
          <div className="gold-border rounded-2xl px-5 py-3">
            <div className="slide-caption text-muted-foreground mb-1">🧑‍🏫 Beispiel-Frage {idx + 1} / {TEACHER_EXAMPLES.length}</div>
            <div className="slide-caption font-semibold">{ex.q}</div>
          </div>
          <div className="gold-border rounded-2xl px-5 py-3" style={{ background: "color-mix(in oklab, var(--gold) 8%, transparent)" }}>
            <div className="slide-caption text-muted-foreground mb-1">✅ Vorgegebene gute Antwort</div>
            <div className="slide-caption">{ex.a}</div>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="slide-caption text-muted-foreground">
        So lernt das Modell: „Ah, so antwortet ein hilfreicher Assistent!“
      </div>
    </div>
  );
}

/* ---------- Stufe 4: RLHF – Daumen hoch / runter --------------------- */

function FeedbackVisual({ active }: { active: boolean }) {
  const [phase, setPhase] = useState(0); // 0 = bewerten, 1 = Ergebnis
  useEffect(() => {
    if (!active) return;
    setPhase(0);
    const t = setInterval(() => setPhase((p) => (p + 1) % 2), 2200);
    return () => clearInterval(t);
  }, [active]);

  const answers = [
    { text: "Antwort A: hilfreich, höflich, korrekt", good: true },
    { text: "Antwort B: unhöflich, daneben, erfunden", good: false },
  ];

  return (
    <div className="flex-1 flex flex-col justify-center gap-5">
      <div className="slide-caption text-muted-foreground">
        Menschen vergleichen zwei Antworten auf dieselbe Frage und geben Noten:
      </div>
      <div className="space-y-3">
        {answers.map((a, k) => (
          <motion.div
            key={k}
            className="gold-border rounded-2xl px-5 py-3 flex items-center justify-between gap-4"
            animate={{
              borderColor: phase === 1 ? (a.good ? "var(--gold)" : "#e0655a") : "color-mix(in oklab, var(--gold) 25%, transparent)",
              background: phase === 1 ? (a.good ? "color-mix(in oklab, var(--gold) 10%, transparent)" : "color-mix(in oklab, #e0655a 8%, transparent)") : "transparent",
            }}
          >
            <span className="slide-caption">{a.text}</span>
            <AnimatePresence>
              {phase === 1 && (
                <motion.span
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 300, delay: k * 0.15 }}
                  style={{ fontSize: 30 }}
                >
                  {a.good ? "👍" : "👎"}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
      <div className="slide-caption text-muted-foreground">
        {phase === 1
          ? "Gute Antworten werden belohnt – das Modell lernt, was Menschen hilfreich finden (RLHF)."
          : "Welche Antwort würdest du belohnen?"}
      </div>
    </div>
  );
}

/* ---------- Stufe 5: Fertiger Chatbot + Grenzen ---------------------- */

function FinishedVisual({ active }: { active: boolean }) {
  const [dots, setDots] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setDots((d) => (d + 1) % 4), 500);
    return () => clearInterval(t);
  }, [active]);

  return (
    <div className="flex-1 flex flex-col justify-center gap-5">
      <div className="gold-border rounded-2xl px-5 py-4" style={{ background: "color-mix(in oklab, var(--gold) 8%, transparent)" }}>
        <div className="slide-caption text-muted-foreground mb-1">🧑 Du:</div>
        <div className="slide-caption font-semibold">Was ist die Hauptstadt von Österreich?</div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="gold-border rounded-2xl px-5 py-4"
      >
        <div className="slide-caption text-muted-foreground mb-1">🤖 LLM{active ? ".".repeat(dots) : ""}</div>
        <div className="slide-caption">Die Hauptstadt von Österreich ist Wien.</div>
      </motion.div>
      <div className="flex flex-wrap gap-3">
        {["⚠️ Wissen hat ein Ablaufdatum", "⚠️ kann Dinge erfinden", "⚠️ kein echtes Verstehen"].map((v) => (
          <span key={v} className="rounded-xl px-4 py-2 slide-caption border" style={{ borderColor: "color-mix(in oklab, #e0655a 45%, transparent)", color: "#e0655a" }}>
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- Folie -------------------------------- */

export function LLMTrainingKidsSlide() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((s) => (s + 1) % STAGES.length), 7000);
    return () => clearInterval(t);
  }, [playing]);

  const s = STAGES[i];

  return (
    <div className="w-full h-full px-24 pt-16 pb-28 grid grid-cols-[1fr_1.15fr] gap-14 overflow-hidden">
      {/* linke Seite: Titel + Stufen */}
      <div className="min-w-0 flex flex-col">
        <div className="slide-kicker mb-4">Modul 1 · So wird ein LLM gebaut</div>
        <h2 className="slide-title">
          Die 3 Schulstufen eines <span className="text-gold-gradient">LLM</span>
        </h2>
        <p className="slide-body text-muted-foreground mt-4 max-w-[680px]">
          Ein LLM durchläuft drei Ausbildungsphasen – fast wie ein Kind: erst die ganze Bibliothek lesen, dann mit einem Lehrer üben, dann Noten bekommen.
        </p>
        <div className="mt-5 space-y-2">
          {STAGES.map((st, k) => (
            <motion.button
              key={st.title}
              onClick={() => { setI(k); setPlaying(false); }}
              animate={{ opacity: k === i ? 1 : 0.45, x: k === i ? 8 : 0 }}
              className="w-full text-left flex items-center gap-4 rounded-2xl px-5 py-2.5 border"
              style={{ borderColor: k === i ? "var(--gold)" : "color-mix(in oklab, var(--gold) 20%, transparent)" }}
            >
              <span style={{ fontSize: 26 }}>{st.emoji}</span>
              <span className="slide-caption">{k + 1}. {st.title}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* rechte Seite: Animation + Erklärung */}
      <div className="glass rounded-3xl p-9 min-w-0 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="flex-1 flex flex-col min-h-0"
          >
            <div className="slide-subtitle text-gold-gradient">{s.title}</div>
            <p className="slide-caption text-muted-foreground mt-2">{s.explain}</p>
            <div className="flex-1 min-h-0 mt-4 flex flex-col">
              {i === 0 && <PretrainingVisual active={i === 0} />}
              {i === 1 && <ErrorLearningVisual active={i === 1} />}
              {i === 2 && <FinetuningVisual active={i === 2} />}
              {i === 3 && <FeedbackVisual active={i === 3} />}
              {i === 4 && <FinishedVisual active={i === 4} />}
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-between items-center mt-6">
          <button
            disabled={i === 0}
            onClick={() => { setI(i - 1); setPlaying(false); }}
            className="gold-border rounded-full px-5 py-2 slide-caption disabled:opacity-30"
          >
            ← Zurück
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPlaying((p) => !p)}
              className="gold-border rounded-full px-5 py-2 slide-caption"
            >
              {playing ? "⏸ Pause" : "▶ Abspielen"}
            </button>
            <span className="slide-caption text-muted-foreground">{i + 1} / {STAGES.length}</span>
          </div>
          <button
            disabled={i === STAGES.length - 1}
            onClick={() => { setI(i + 1); setPlaying(false); }}
            className="gold-border rounded-full px-5 py-2 slide-caption disabled:opacity-30"
          >
            Weiter →
          </button>
        </div>
        <div className="slide-caption text-muted-foreground mt-3 text-center opacity-70">
          Vereinfachte Beispielwerte für den Unterricht – keine echten Messwerte eines bestimmten Modells.
        </div>
      </div>
    </div>
  );
}
