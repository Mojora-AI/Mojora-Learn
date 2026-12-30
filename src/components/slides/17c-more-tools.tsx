import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ExternalLink, Lightbulb, MessageSquare, Cpu, Check, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { aiTools } from "@/lib/ai-tools";

function MoreToolSlide({ id }: { id: string }) {
  const tool = aiTools.find((item) => item.id === id);
  const [example, setExample] = useState(false);
  const reduce = useReducedMotion();
  if (!tool) return null;
  return (
    <div className="h-full w-full px-28 pt-20 pb-32 flex flex-col">
      <div className="slide-kicker mb-5">Modul 2 · Weitere Sprachmodelle & Chat-Apps</div>
      <div className="flex items-start justify-between gap-12">
        <div><h2 className="slide-title !tracking-normal">{tool.name}</h2><p className="slide-body text-gold mt-4">{tool.maker} · {tool.model}</p></div>
        <Button asChild variant="outline" className="h-16 px-6 text-2xl"><a href={tool.url} target="_blank" rel="noopener noreferrer">Tool öffnen <ExternalLink /></a></Button>
      </div>
      <p className="text-[38px] leading-snug mt-7 max-w-[1500px] text-muted-foreground">{tool.description}</p>
      <div className="grid grid-cols-[1fr_1.1fr] gap-16 mt-12 flex-1 min-h-0">
        <div>
          <h3 className="slide-body-lg text-gold mb-6">{tool.focus}</h3>
          <div className="space-y-5">{tool.strengths.map((text, i) => <motion.div key={text} initial={{ opacity: 0, x: reduce ? 0 : -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * .12 }} className="flex gap-4 slide-body"><Check className="text-gold shrink-0 mt-2 size-7" />{text}</motion.div>)}</div>
          <div className="mt-9 border-t border-border pt-6"><div className="slide-kicker mb-4">Achtung</div><p className="slide-caption">{tool.caution}</p></div>
        </div>
        <div className="border-l border-border pl-12 flex flex-col">
          <div className="flex gap-4 items-center mb-6"><Lightbulb className="size-8 text-gold" /><h3 className="slide-body-lg">Im Kurs ausprobieren</h3></div>
          <Button variant={example ? "secondary" : "outline"} aria-expanded={example} onClick={() => setExample(!example)} className="h-16 text-2xl self-start px-6"><Eye />{example ? "Beispiel ausblenden" : "Praxisbeispiel zeigen"}</Button>
          <div className="mt-7 min-h-[210px]" aria-live="polite"><AnimatePresence mode="wait">{example && <motion.blockquote key="prompt" initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-lg gold-border bg-card p-7"><div className="slide-kicker mb-4">Unser Prompt · keine KI-Antwort</div><p className="slide-body">{tool.prompt}</p></motion.blockquote>}</AnimatePresence></div>
          <p className="slide-caption mt-5"><span className="text-gold font-medium">Tipp:</span> {tool.tip}</p>
        </div>
      </div>
      <a href={tool.source} target="_blank" rel="noopener noreferrer" className="mt-6 text-xl text-muted-foreground underline underline-offset-4 self-start">Herstellerquelle · Stand: 27.10.2026</a>
    </div>
  );
}

export function DeepSeekSlide() { return <MoreToolSlide id="deepseek" />; }
export function MistralSlide() { return <MoreToolSlide id="mistral" />; }
export function MetaAISlide() { return <MoreToolSlide id="meta" />; }
export function QwenSlide() { return <MoreToolSlide id="qwen" />; }
export function GrokSlide() { return <MoreToolSlide id="grok" />; }
export function KimiSlide() { return <MoreToolSlide id="kimi" />; }

export function AppVsModelSlide() {
  return <div className="w-full h-full px-28 pt-24 pb-32">
    <div className="slide-kicker mb-5">Modul 2 · Wichtig unterscheiden</div>
    <h2 className="slide-title !tracking-normal">Chat-App ≠ <span className="text-gold-gradient">Sprachmodell</span></h2>
    <p className="text-[40px] text-muted-foreground mt-8">Die App ist das Cockpit. Das Modell ist der Motor.</p>
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-12 mt-20">
      <div><MessageSquare className="size-20 text-gold mb-8" /><h3 className="slide-body-lg mb-5">Die Chat-App</h3><p className="slide-body">Hier schreiben wir, laden Dateien hoch und nutzen Suche oder andere Werkzeuge.</p><p className="slide-caption mt-8">Beispiele: ChatGPT, Le Chat, Meta AI</p></div>
      <ArrowRight className="size-16 text-gold" />
      <div><Cpu className="size-20 text-gold mb-8" /><h3 className="slide-body-lg mb-5">Das Sprachmodell</h3><p className="slide-body">Es verarbeitet die Eingabe und erzeugt Text. Eine App kann mehrere Modelle anbieten.</p><p className="slide-caption mt-8">Beispiele: GPT, Mistral, Llama</p></div>
    </div>
    <p className="slide-body mt-16 border-t border-border pt-8 text-gold">Mehr Parameter heißt nicht automatisch besser. Aufgabe, Training und Werkzeuge zählen mit.</p>
  </div>;
}