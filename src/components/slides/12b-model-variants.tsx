import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Zap, Scale, Brain, Database, RefreshCw, ThumbsUp, GitBranch, ShieldCheck, ArrowLeft, ArrowRight, Eye, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { claudeVariants, variantTrainingSteps, modelChoiceCases } from "@/lib/model-variants";

function Frame({ title, intro, children, source = "https://www.anthropic.com/claude" }: { title: string; intro: string; children: ReactNode; source?: string }) {
  return <div className="w-full h-full px-28 pt-20 pb-32 flex flex-col">
    <div className="slide-kicker mb-5">Modul 2 · Modelle verstehen</div>
    <h2 className="slide-title !tracking-normal">{title}</h2>
    <p className="text-[36px] leading-snug text-muted-foreground mt-6 max-w-[1580px]">{intro}</p>
    <div className="flex-1 min-h-0 mt-10">{children}</div>
    <a href={source} target="_blank" rel="noopener noreferrer" className="text-xl text-muted-foreground underline underline-offset-4 flex gap-2 items-center mt-5 self-start">Herstellerquelle · 27.10.2026 <ExternalLink className="size-4" /></a>
  </div>;
}

export function WhyVariantsSlide() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const reasons = [
    { icon: Zap, title: "Tempo", text: "Eine kurze Nachricht muss nicht lange warten. Schnelle Varianten eignen sich für viele kleine Aufgaben.", example: "Beispiel: 100 kurze Nachrichten sortieren." },
    { icon: Brain, title: "Leistungsfähigkeit", text: "Komplexe Aufgaben brauchen oft mehr Rechenaufwand. Dafür gibt es leistungsfähigere Varianten – ohne Garantie auf richtige Antworten.", example: "Beispiel: Einen schwierigen technischen Plan vergleichen." },
    { icon: Scale, title: "Kosten", text: "Rechnen kostet Geld. Ein aufwendiges Modell lohnt sich nicht für jede Aufgabe. Der Chat-Tarif kann mehrere Modelle bündeln.", example: "Beispiel: Für einen kurzen Titel reicht oft eine schnelle Variante." },
  ];
  const reason = reasons[active];
  return <Frame title="Warum gibt es mehrere Modelle?" intro="Wie bei Werkzeugen: Nicht jede Aufgabe braucht das größte Gerät.">
    <div className="grid grid-cols-3 gap-6">{reasons.map((item, i) => <Button key={item.title} onClick={() => setActive(i)} aria-pressed={i === active} variant={i === active ? "default" : "outline"} className="h-28 text-[34px] gap-5"><item.icon className="!size-10" />{item.title}</Button>)}</div>
    <AnimatePresence mode="wait"><motion.div key={active} initial={{ opacity: 0, y: reduce ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-12 border-l-4 border-gold pl-10 max-w-[1480px]"><h3 className="text-[48px] text-gold mb-5">{reason.title}</h3><p className="text-[36px] leading-snug">{reason.text}</p><p className="slide-body text-muted-foreground mt-7">{reason.example}</p></motion.div></AnimatePresence>
    <p className="slide-caption mt-10">Modellname = Variante · Versionsnummer = Generation · Denkmodus = zusätzlicher Rechenaufwand bei der Antwort.</p>
  </Frame>;
}

export function ClaudeVariantsSlide() {
  const [selected, setSelected] = useState(1);
  const reduce = useReducedMotion();
  const variant = claudeVariants[selected];
  const icons = [Zap, Scale, Brain];
  return <Frame title="Haiku · Sonnet · Opus" intro="Drei Varianten der Claude-Familie – nicht drei unterschiedliche Firmen.">
    <div className="grid grid-cols-[.8fr_1.2fr] gap-16">
      <div className="space-y-5">{claudeVariants.map((item, i) => { const Icon = icons[i]; return <Button key={item.name} onClick={() => setSelected(i)} aria-pressed={i === selected} variant={i === selected ? "default" : "outline"} className="h-28 w-full justify-start px-8 text-[36px] gap-5"><Icon className="!size-10" />{item.name}</Button>; })}<p className="slide-caption mt-6">Die Namen beschreiben eine Produktlinie. Die konkrete Version kann ihre Fähigkeiten verändern.</p></div>
      <AnimatePresence mode="wait"><motion.div key={variant.name} initial={{ opacity: 0, x: reduce ? 0 : 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="border-l border-border pl-12"><h3 className="text-[44px] text-gold mb-5">{variant.role}</h3><p className="slide-body">{variant.explanation}</p><div className="mt-8"><div className="slide-kicker mb-4">Beispielauftrag</div><p className="slide-body">„{variant.example}“</p></div><p className="slide-caption mt-8">{variant.tradeoff}</p></motion.div></AnimatePresence>
    </div>
  </Frame>;
}

export function ModelTrainingVariantsSlide() {
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const current = variantTrainingSteps[step];
  const icons = [Database, RefreshCw, ThumbsUp, GitBranch, ShieldCheck];
  const Icon = icons[step];
  return <Frame title="Wie werden Varianten trainiert?" intro="Das Grundprinzip ist ähnlich. Daten, Aufbau und Optimierung können sich unterscheiden." source="https://www.anthropic.com/transparency">
    <div className="grid grid-cols-[.85fr_1.15fr] gap-14 h-full">
      <div className="space-y-4">{variantTrainingSteps.map((item, i) => <Button key={item.title} onClick={() => setStep(i)} aria-pressed={step === i} variant={step === i ? "default" : "outline"} className="h-[76px] text-[27px] w-full justify-start px-6">{i + 1}. {item.title}</Button>)}<p className="text-[22px] text-muted-foreground leading-snug pt-3">Vereinfachter Ablauf, kein veröffentlichtes Rezept für jede Claude-Version. Genaue Datensätze und Parameterzahlen sind nicht vollständig offengelegt.</p></div>
      <div className="border-l border-border pl-12 flex flex-col">
        <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex-1"><Icon className="size-16 text-gold mb-5" /><h3 className="text-[42px] text-gold mb-5">{current.title}</h3><p className="slide-body">{current.text}</p><div className="grid grid-cols-3 gap-3 mt-7">{current.visual.map(text => <div key={text} className="bg-secondary rounded-lg p-4 text-[22px] text-center">{text}</div>)}</div><p className="text-[24px] leading-snug text-muted-foreground mt-6">{current.takeaway}</p></motion.div></AnimatePresence>
        <div className="flex items-center justify-between mt-6"><Button variant="outline" aria-label="Vorheriger Trainingsschritt" disabled={step === 0} onClick={() => setStep(step - 1)} className="size-14" title="Vorheriger Trainingsschritt"><ArrowLeft /></Button><span className="text-2xl text-muted-foreground">{step + 1} / 5</span><Button variant="outline" aria-label="Nächster Trainingsschritt" disabled={step === 4} onClick={() => setStep(step + 1)} className="size-14" title="Nächster Trainingsschritt"><ArrowRight /></Button></div>
      </div>
    </div>
  </Frame>;
}

export function ModelChoiceSlide() {
  const [selected, setSelected] = useState(0);
  const [reveal, setReveal] = useState(false);
  const current = modelChoiceCases[selected];
  return <Frame title="Welches Modell würdest du wählen?" intro="Eine Übung mit Claude: Erst überlegen, dann einen möglichen Einstieg ansehen.">
    <div className="flex gap-4 mb-10">{modelChoiceCases.map((item, i) => <Button key={item.task} variant={selected === i ? "default" : "outline"} aria-pressed={selected === i} onClick={() => { setSelected(i); setReveal(false); }} className="h-16 px-8 text-2xl">Aufgabe {i + 1}</Button>)}</div>
    <h3 className="text-[44px] leading-snug max-w-[1450px] min-h-[100px]">{current.task}</h3>
    <Button variant="outline" className="h-16 px-7 text-2xl mt-7" onClick={() => setReveal(!reveal)} aria-expanded={reveal}><Eye />{reveal ? "Vorschlag ausblenden" : "Vorschlag zeigen"}</Button>
    <div aria-live="polite" className="min-h-[150px] mt-8">{reveal && <div className="border-l-4 border-gold pl-8"><h4 className="text-[40px] text-gold mb-4">{current.pick} als Einstieg</h4><p className="slide-body max-w-[1450px]">{current.reason}</p></div>}</div>
    <p className="slide-caption">Kein Leistungstest: Auch andere Modelle können passen. Namen wie „Flash“ oder „Pro“ gehören zu anderen Familien; Mistral ist ein Anbieter, nicht eine Claude-Variante.</p>
  </Frame>;
}