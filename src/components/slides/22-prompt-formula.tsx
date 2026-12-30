import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Target, UserCircle, FileText, LayoutTemplate, RefreshCw, ArrowLeft, ArrowRight, Clipboard, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { promptBuildSteps, promptBuildResults } from "@/lib/prompt-workshop";
const icons = [Target, UserCircle, FileText, LayoutTemplate, RefreshCw];
export function PromptFormulaSlide() {
  const [step, setStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const reduce = useReducedMotion();
  const initialPrompt = promptBuildSteps.slice(0, Math.min(step + 1, 4)).map(s => s.text).join("\n");
  const copyText = step === 4 ? `${initialPrompt}\n\nNach der ersten Antwort als neue Nachricht:\n${promptBuildSteps[4].text}` : initialPrompt;
  async function copy() { try { await navigator.clipboard.writeText(copyText); setCopied(true); setError(false); } catch { setError(true); } }
  function change(n: number) { setStep(n); setCopied(false); setError(false); }
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <div className="slide-kicker !tracking-normal mb-4">Modul 3 · Die Prompt-Formel</div>
    <h2 className="font-display text-[72px] font-semibold leading-snug tracking-normal">5 Bausteine für jeden guten Prompt</h2>
    <p className="text-[30px] text-muted-foreground mt-3">Ein Auftrag wächst Schritt für Schritt. Nutze die Bausteine, die zur Aufgabe passen – mehr ist nicht immer besser.</p>
    <div className="grid grid-cols-5 gap-5 mt-8">{promptBuildSteps.map((s,i) => { const Icon=icons[i]; return <Button key={s.label} variant={step===i ? "default" : "outline"} aria-pressed={step===i} onClick={() => change(i)} className="h-20 text-[29px] gap-4"><Icon className="!size-8" />{s.label}</Button>; })}</div>
    <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity:0, y:reduce ? 0 : 10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }} className="grid grid-cols-2 gap-14 mt-8 flex-1 min-h-0">
      <div><h3 className="text-[28px] text-gold mb-4">{step === 4 ? "Erst Auftrag, dann Feedback" : "Dein Auftrag"}</h3><p className="text-[27px] whitespace-pre-line leading-snug">{initialPrompt}</p>{step===4 && <div className="border-l-4 border-gold pl-6 mt-5"><div className="text-[21px] text-muted-foreground mb-2">Neue Nachricht nach der ersten Antwort</div><p className="text-[26px] leading-snug">{promptBuildSteps[4].text}</p></div>}<Button variant="outline" className="h-14 text-[24px] mt-7" onClick={copy}>{copied ? <Check /> : <Clipboard />}{copied ? "Kopiert" : "Auftrag kopieren"}</Button><p role="status" className="text-[21px] mt-3 text-muted-foreground">{error ? "Bitte den Text manuell kopieren." : ""}</p></div>
      <div className="border-l border-border pl-10"><h3 className="text-[28px] text-gold mb-4">Mögliche Beispielantwort</h3><p className="text-[27px] leading-snug whitespace-pre-line">{promptBuildResults[step]}</p><p className="text-[21px] text-muted-foreground mt-6">Didaktisch erstellt, nicht live von einer KI erzeugt. Bausteine lenken Inhalt und Form; sie garantieren keine fehlerfreie Antwort.</p></div>
    </motion.div></AnimatePresence>
    <div className="flex justify-between items-center mt-5"><Button variant="outline" size="icon" className="size-14" title="Vorheriger Prompt-Baustein" aria-label="Vorheriger Prompt-Baustein" disabled={step===0} onClick={() => change(step-1)}><ArrowLeft /></Button><span className="text-[24px] text-muted-foreground">{step+1} / 5 · {promptBuildSteps[step].label}</span><Button variant="outline" size="icon" className="size-14" title="Nächster Prompt-Baustein" aria-label="Nächster Prompt-Baustein" disabled={step===4} onClick={() => change(step+1)}><ArrowRight /></Button></div>
  </div>;
}
