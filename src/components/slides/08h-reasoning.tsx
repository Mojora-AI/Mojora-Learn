import type { ReactNode } from "react";
import { motion } from "motion/react";
import { KidStepsSlide } from "./_kid-steps";

function Line({ children, delay, tone }: { children: ReactNode; delay: number; tone?: "red" | "gold" }) {
  const c = tone === "red" ? "#e0655a" : tone === "gold" ? "var(--gold)" : undefined;
  return (
    <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }}
      className="slide-caption" style={{ color: c }}>{children}</motion.div>
  );
}

const Q = "3 Äpfel kosten 1,50 €. Was kosten 7 Äpfel?";

function Question() {
  return <div className="gold-border rounded-2xl px-5 py-3 slide-caption">❓ {Q}</div>;
}

function FastScene() {
  return (
    <div className="flex-1 flex flex-col justify-center gap-5">
      <Question />
      <Line delay={0.6}>⚡ Sofort-Antwort (ohne Nachdenken):</Line>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2 }}
        className="rounded-2xl px-5 py-4 border slide-body" style={{ borderColor: "#e0655a" }}>„7 Äpfel kosten 3,15 €.“</motion.div>
      <Line delay={2.2} tone="red">✗ klingt sicher, ist aber falsch – das Modell hat nur „geraten“, welche Zahl gut passt.</Line>
    </div>
  );
}

function ScratchScene() {
  const lines = ["Was ist gefragt? → Preis für 7 Äpfel", "Was weiß ich? → 3 Äpfel = 1,50 €", "Plan: erst Preis für 1 Apfel, dann × 7"];
  return (
    <div className="flex-1 flex flex-col justify-center gap-4">
      <Question />
      <div className="rounded-2xl px-5 py-4 border border-dashed space-y-3" style={{ borderColor: "color-mix(in oklab, var(--gold) 50%, transparent)" }}>
        <div className="slide-caption text-muted-foreground">📝 Schmierzettel (meist unsichtbar für dich)</div>
        {lines.map((l, k) => <Line key={l} delay={0.6 + k * 1.1}>✏️ {l}</Line>)}
      </div>
    </div>
  );
}

function CalcScene() {
  return (
    <div className="flex-1 flex flex-col justify-center gap-4">
      <Question />
      <div className="rounded-2xl px-5 py-4 border border-dashed space-y-3" style={{ borderColor: "color-mix(in oklab, var(--gold) 50%, transparent)" }}>
        <Line delay={0.4}>1️⃣ 1,50 € ÷ 3 = <b>0,50 €</b> pro Apfel</Line>
        <Line delay={1.6}>2️⃣ 7 × 0,50 € = <b>3,50 €</b></Line>
      </div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.8 }}
        className="gold-border rounded-2xl px-5 py-4 slide-body">🤖 „7 Äpfel kosten 3,50 €.“</motion.div>
    </div>
  );
}

function CheckScene() {
  return (
    <div className="flex-1 flex flex-col justify-center gap-4">
      <div className="rounded-2xl px-5 py-4 border border-dashed space-y-3" style={{ borderColor: "color-mix(in oklab, var(--gold) 50%, transparent)" }}>
        <Line delay={0.3}>🔍 Gegenprobe: 3,50 € ÷ 7 = 0,50 € pro Apfel</Line>
        <Line delay={1.3}>🔍 Und 3 × 0,50 € = 1,50 € – passt zur Aufgabe</Line>
        <Line delay={2.3} tone="gold">✔ Ergebnis bestätigt → erst jetzt wird geantwortet</Line>
      </div>
      <Line delay={3.2}>Findet es einen Fehler, rechnet es den Schritt neu – bevor du etwas siehst. Fehler sind trotzdem möglich!</Line>
    </div>
  );
}

function WhenScene() {
  const rows: [string, string, boolean][] = [
    ["🧮 Matheaufgabe", "Reasoning", true], ["🗓️ Lernplan bauen", "Reasoning", true],
    ["🧩 Logikrätsel", "Reasoning", true], ["👋 „Hallo, wie geht's?“", "schnelles Modell", false],
    ["🌍 Hauptstadt von Italien?", "schnelles Modell", false],
  ];
  return (
    <div className="flex-1 flex flex-col justify-center gap-3">
      {rows.map(([a, b, r], k) => (
        <motion.div key={a} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + k * 0.4 }}
          className="flex items-center justify-between rounded-xl px-5 py-2.5 border"
          style={{ borderColor: r ? "var(--gold)" : "color-mix(in oklab, var(--gold) 20%, transparent)" }}>
          <span className="slide-caption">{a}</span>
          <span className="slide-caption" style={{ color: r ? "var(--gold)" : undefined }}>{r ? "🧠 " : "⚡ "}{b}</span>
        </motion.div>
      ))}
      <Line delay={2.6}>Reasoning braucht länger und mehr Energie – nur einsetzen, wenn es sich lohnt.</Line>
    </div>
  );
}

export function ReasoningKidsSlide() {
  return (
    <KidStepsSlide
      kicker="Modul 1 · Reasoning"
      title="Was ist"
      highlight="Reasoning?"
      intro="Neue Modelle (z.B. o3, Claude, Gemini Thinking) denken erst Schritt für Schritt nach, bevor sie antworten."
      analogy="Kopfrechnen vs. Rechnen mit Schmierzettel – mit Zettel passieren viel weniger Fehler."
      note="Die falsche Sofort-Antwort ist ein ausgedachtes Lehrbeispiel, keine echte Ausgabe eines bestimmten Modells."
      steps={[
        { emoji: "⚡", title: "Ohne Reasoning", text: "Das Modell schreibt sofort los. Bei kniffligen Aufgaben rät es dann oft eine Zahl, die nur gut klingt.", visual: [], scene: <FastScene /> },
        { emoji: "📝", title: "Schmierzettel", text: "Mit Reasoning schreibt es zuerst Gedankenschritte auf: Was ist gefragt? Was weiß ich? Wie gehe ich vor?", visual: [], scene: <ScratchScene /> },
        { emoji: "🧮", title: "Schritt für Schritt rechnen", text: "Statt alles auf einmal zu raten, löst es kleine Teilaufgaben nacheinander – jede ist leicht.", visual: [], scene: <CalcScene /> },
        { emoji: "🔍", title: "Selbst prüfen", text: "Es kontrolliert das eigene Ergebnis mit einer Gegenprobe und verbessert Fehler.", visual: [], scene: <CheckScene /> },
        { emoji: "⚖️", title: "Wann nutzen?", text: "Für Mathe, Logik und Planung lohnt sich Nachdenken. Für einfache Fragen reicht das schnelle Modell.", visual: [], scene: <WhenScene /> },
      ]}
    />
  );
}
