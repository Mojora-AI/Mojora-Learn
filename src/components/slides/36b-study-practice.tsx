import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Scale, Lightbulb } from "lucide-react";
import { studyMethods, helpVsCheat, studyHacks } from "@/lib/study-practice";

function Header({ kicker, title, Icon }: { kicker: string; title: string; Icon: typeof Brain }) {
  return <>
    <div className="slide-kicker !tracking-normal mb-4">{kicker}</div>
    <div className="flex gap-5 items-center mb-8"><Icon className="size-12 text-gold shrink-0" /><h2 className="font-display text-[60px] leading-snug font-semibold">{title}</h2></div>
  </>;
}

export function StudyMethodsSlide() {
  const [i, setI] = useState(0);
  const m = studyMethods[i];
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 4 · Praxis · Lernmethoden" title="4 Lernmethoden – mit KI als Trainer" Icon={Brain} />
    <div className="flex gap-4 mb-8">{studyMethods.map((s, k) => <button key={s.name} onClick={() => setI(k)} className={`px-6 py-3 rounded-full text-[24px] border-2 ${k === i ? "bg-gold text-background border-gold" : "border-border hover:border-gold"}`}>{s.name}</button>)}</div>
    <AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-2 gap-10 flex-1">
      <div><div className="text-[24px] text-gold mb-2">{m.subject} · {m.idea}</div><div className="text-[23px] text-muted-foreground mb-3 mt-6">Prompt zum Ausprobieren</div><p className="text-[30px] leading-snug border-l-4 border-gold pl-6">„{m.prompt}“</p></div>
      <div className="border-l border-border pl-10"><div className="text-[23px] text-muted-foreground mb-3">Mögliche Antwort (Beispiel)</div><p className="text-[30px] leading-snug mb-10">{m.result}</p><p className="text-[27px] leading-snug"><span className="text-gold">💡 Trick: </span>{m.tip}</p></div>
    </motion.div></AnimatePresence>
  </div>;
}

export function HelpVsCheatSlide() {
  const [shown, setShown] = useState<number[]>([]);
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 4 · Übung · Lernen statt Abschreiben" title="Mach aus dem Abschreib-Prompt einen Lern-Prompt" Icon={Scale} />
    <div className="flex flex-col gap-6">{helpVsCheat.map((h, k) => { const o = shown.includes(k); return (
      <div key={k} className="grid grid-cols-[1fr_auto_1fr] gap-8 items-center border-t border-border pt-6">
        <div><div className="text-[22px] text-muted-foreground mb-2">✗ KI macht es für dich</div><p className="text-[29px] leading-snug">{h.cheat}</p></div>
        <button onClick={() => setShown(o ? shown.filter(x => x !== k) : [...shown, k])} className="px-6 py-3 rounded-full border-2 border-gold text-gold text-[24px]">{o ? "←" : "Umbauen →"}</button>
        <div aria-live="polite">{o ? <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}><div className="text-[22px] text-gold mb-2">✓ KI hilft dir lernen</div><p className="text-[29px] leading-snug">{h.learn}</p></motion.div> : <p className="text-[26px] text-muted-foreground">Erst selbst überlegen …</p>}</div>
      </div>); })}</div>
    <p className="text-[25px] text-muted-foreground mt-auto pt-6"><span className="text-gold">Regel:</span> Wenn du das Ergebnis nicht erklären kannst, hast du nicht gelernt – und Lehrkräfte merken es oft.</p>
  </div>;
}

export function StudyHacksSlide() {
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 4 · Tipps & Tricks" title="6 Lern-Hacks, die kaum jemand nutzt" Icon={Lightbulb} />
    <div className="grid grid-cols-3 gap-8">{studyHacks.map((h, k) => (
      <motion.div key={h.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.08 }} whileHover={{ y: -6 }} className="border border-border rounded-2xl p-7 hover:border-gold transition-colors">
        <div className="text-[22px] text-gold mb-2">#{k + 1}</div><h3 className="text-[32px] font-semibold mb-3">{h.title}</h3><p className="text-[25px] leading-snug text-muted-foreground">{h.text}</p>
      </motion.div>))}</div>
    <p className="text-[24px] text-muted-foreground mt-auto pt-6"><span className="text-gold">Aufgabe:</span> Wähle 2 Hacks und teste sie jetzt mit einem eigenen Schulfach.</p>
  </div>;
}
