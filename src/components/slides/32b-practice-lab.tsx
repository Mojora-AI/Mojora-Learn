import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FlaskConical, Wrench, Zap, Copy, Check } from "lucide-react";
import { labBlocks, labResults, repairChallenges, powerPhrases } from "@/lib/prompt-workshop";

function Header({ kicker, title, Icon }: { kicker: string; title: string; Icon: typeof Zap }) {
  return <>
    <div className="slide-kicker !tracking-normal mb-4">{kicker}</div>
    <div className="flex gap-5 items-center mb-8"><Icon className="size-12 text-gold shrink-0" /><h2 className="font-display text-[60px] leading-snug font-semibold">{title}</h2></div>
  </>;
}

export function PromptLabSlide() {
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  const prompt = ["Erkläre Fotosynthese.", ...labBlocks.filter(b => on.includes(b.id)).map(b => b.text)].join(" ");
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 3 · Übung · Prompt-Labor" title="Bau den Prompt Stück für Stück" Icon={FlaskConical} />
    <div className="flex gap-4 mb-8">{labBlocks.map(b => { const a = on.includes(b.id); return (
      <button key={b.id} onClick={() => setOn(a ? on.filter(x => x !== b.id) : [...on, b.id])}
        className={`px-7 py-4 rounded-full text-[26px] border-2 transition ${a ? "bg-gold text-background border-gold" : "border-border hover:border-gold"}`}>{a ? "✓ " : "+ "}{b.label}</button>); })}</div>
    <div className="grid grid-cols-2 gap-10 flex-1 min-h-0">
      <div className="border-l-4 border-gold pl-8"><div className="text-[23px] text-muted-foreground mb-3">Dein Prompt</div><p className="text-[29px] leading-snug">„{prompt}“</p></div>
      <div className="border-l border-border pl-10">
        <div className="text-[23px] text-muted-foreground mb-3">Prompt-Qualität</div>
        <div className="h-5 rounded-full bg-muted overflow-hidden mb-6"><motion.div className="h-full bg-gold" animate={{ width: `${(n / 5) * 100}%` }} /></div>
        <div className="text-[23px] text-muted-foreground mb-3">Typische Antwort (Beispiel)</div>
        <AnimatePresence mode="wait"><motion.p key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[30px] leading-snug">{labResults[n]}</motion.p></AnimatePresence>
      </div>
    </div>
    <p className="text-[24px] text-muted-foreground mt-6"><span className="text-gold">Aufgabe:</span> Probiere die Bausteine in deiner KI aus – welcher verändert die Antwort am stärksten? · Antworten hier sind illustrativ.</p>
  </div>;
}

export function PromptRepairSlide() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const c = repairChallenges[i];
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 3 · Übung · Prompt-Werkstatt" title="Repariere den schwachen Prompt" Icon={Wrench} />
    <div className="flex gap-4 mb-8">{repairChallenges.map((_, k) => <button key={k} onClick={() => { setI(k); setOpen(false); }} className={`px-6 py-3 rounded-full text-[24px] border-2 ${k === i ? "border-gold text-gold" : "border-border"}`}>Fall {k + 1}</button>)}</div>
    <div className="grid grid-cols-2 gap-10 flex-1">
      <div><div className="text-[23px] text-muted-foreground mb-3">Schwacher Prompt</div><p className="text-[40px] mb-6">„{c.weak}“</p>
        <p className="text-[27px] leading-snug text-muted-foreground mb-8"><span className="text-gold">Problem: </span>{c.problem}</p>
        <p className="text-[26px]">⏱ 2 Minuten: Schreibt zu zweit eine bessere Version – dann vergleichen.</p>
        <button onClick={() => setOpen(!open)} className="mt-8 px-8 py-4 rounded-full bg-gold text-background text-[26px]">{open ? "Lösung ausblenden" : "Musterlösung zeigen"}</button></div>
      <div className="border-l border-border pl-10" aria-live="polite">{open ? <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <div className="text-[23px] text-muted-foreground mb-3">Starker Prompt</div><p className="text-[29px] leading-snug whitespace-pre-line border-l-4 border-gold pl-6 mb-8">{c.fixed}</p>
        <p className="text-[27px] leading-snug"><span className="text-gold">💡 Trick: </span>{c.trick}</p></motion.div>
        : <p className="text-[28px] text-muted-foreground">Erst selbst probieren …</p>}</div>
    </div>
  </div>;
}

export function PowerPhrasesSlide() {
  const [copied, setCopied] = useState<number | null>(null);
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 3 · Tipps & Tricks" title="8 Sätze, die jede Antwort verbessern" Icon={Zap} />
    <div className="grid grid-cols-2 gap-x-12 gap-y-6">{powerPhrases.map((p, k) => (
      <motion.button key={p.phrase} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.06 }}
        onClick={() => { navigator.clipboard?.writeText(p.phrase); setCopied(k); setTimeout(() => setCopied(null), 1500); }}
        className="text-left border-t border-border pt-4 flex gap-5 group">
        {copied === k ? <Check className="size-8 text-gold shrink-0 mt-1" /> : <Copy className="size-8 text-muted-foreground group-hover:text-gold shrink-0 mt-1" />}
        <div><p className="text-[30px] leading-snug">„{p.phrase}“</p><p className="text-[23px] text-muted-foreground mt-1">{p.when}</p></div>
      </motion.button>))}</div>
    <p className="text-[24px] text-muted-foreground mt-auto pt-6"><span className="text-gold">Tipp:</span> Klicken zum Kopieren – und an deinen nächsten Prompt anhängen.</p>
  </div>;
}
