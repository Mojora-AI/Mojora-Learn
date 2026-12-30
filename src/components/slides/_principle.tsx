import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Clipboard, Eye, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PromptExample } from "@/lib/prompt-workshop";

export function PromptComparison({ examples }: { examples: PromptExample[] }) {
  const [selected, setSelected] = useState(0);
  const [reveal, setReveal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const reduce = useReducedMotion();
  const item = examples[selected];
  if (!item) return null;
  async function copy() {
    if (!item) return;
    try { await navigator.clipboard.writeText(item.goodPrompt); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
  }
  return <div>
    <div className="flex gap-4 items-center mb-6">{examples.map((example, i) => <Button key={example.label} variant={selected === i ? "default" : "outline"} aria-pressed={selected === i} className="h-14 px-7 text-[25px]" onClick={() => { setSelected(i); setReveal(false); setCopied(false); setCopyError(false); }}>{example.label}</Button>)}<span className="ml-auto text-[21px] text-muted-foreground">Didaktische Beispielantworten · keine Live-KI-Ausgaben</span></div>
    <AnimatePresence mode="wait"><motion.div key={selected} initial={{ opacity: 0, y: reduce ? 0 : 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div className="grid grid-cols-2 gap-12">
        {[{ label: "Unklarer Prompt", prompt: item.badPrompt, result: item.badResult, good: false }, { label: "Gezielter Prompt", prompt: item.goodPrompt, result: item.goodResult, good: true }].map(side => <div key={side.label} className={`border-t-2 pt-5 ${side.good ? "border-gold" : "border-border"}`}><h3 className={`text-[27px] font-medium mb-4 ${side.good ? "text-gold" : "text-muted-foreground"}`}>{side.label}</h3><p className="text-[28px] leading-snug min-h-[158px] select-text">„{side.prompt}“</p><div className="border-t border-border pt-4 mt-3 min-h-[196px]" aria-live="polite"><div className="text-[21px] text-muted-foreground mb-3">Mögliche Beispielantwort</div>{reveal ? <p className="text-[26px] leading-snug whitespace-pre-line">{side.result}</p> : <p className="text-[24px] text-muted-foreground">Noch nicht eingeblendet.</p>}</div></div>)}
      </div>
      <div className="flex gap-5 mt-5 items-center"><Button variant="outline" className="h-14 text-[24px]" aria-expanded={reveal} onClick={() => setReveal(!reveal)}><Eye />{reveal ? "Antworten ausblenden" : "Antworten vergleichen"}</Button><Button variant="secondary" className="h-14 text-[24px]" onClick={copy}>{copied ? <Check /> : <Clipboard />}{copied ? "Kopiert" : "Guten Prompt kopieren"}</Button><span role="status" className="text-[21px] text-muted-foreground">{copyError ? "Bitte den Prompt manuell markieren und kopieren." : ""}</span></div>
      <p className="text-[26px] leading-snug mt-6"><span className="text-gold font-medium">Wirkung: </span>{item.why}</p>
      <p className="text-[24px] leading-snug text-muted-foreground mt-4"><span className="text-gold">Praxis-Kniff: </span>{item.tip}</p>
    </motion.div></AnimatePresence>
  </div>;
}

export function PrincipleSlide({ number, Icon, title, subtitle, examples }: { number: number; Icon: LucideIcon; title: string; subtitle: string; examples: PromptExample[] }) {
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <div className="slide-kicker !tracking-normal mb-4">Modul 3 · Prompt-Baustein {number} / 5</div>
    <div className="flex items-center gap-6"><Icon className="size-14 text-gold shrink-0" /><h2 className="font-display text-[76px] font-semibold leading-snug tracking-normal">{title}</h2></div>
    <p className="text-[30px] leading-snug text-muted-foreground mt-3 mb-8">{subtitle}</p>
    <PromptComparison examples={examples} />
    <p className="text-[20px] text-muted-foreground mt-auto pt-4">Die Beispiele verdeutlichen Unterschiede. Tatsächliche Antworten variieren; klare Prompts garantieren keine richtigen Fakten.</p>
  </div>;
}
