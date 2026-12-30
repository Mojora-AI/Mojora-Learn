import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Clipboard, Eye, GitCompareArrows, Layers, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { answerDifferenceReasons, personContextExamples, variationPrompt, variationSamples, answerComparisonExperiments, comparisonPrompt } from "@/lib/prompt-workshop";

function Frame({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return <div className="relative w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <div className="slide-kicker !tracking-normal mb-4">Modul 3 · Gleicher Prompt, andere Antwort</div>
    <h2 className="font-display text-[68px] leading-snug font-semibold tracking-normal">{title}</h2>
    <p className="text-[30px] text-muted-foreground leading-snug mt-3 mb-8">{intro}</p>
    <div className="flex-1 min-h-0">{children}</div>
    <div className="absolute bottom-8 left-24 right-24 flex gap-8 text-[20px] text-muted-foreground">
      <a className="underline underline-offset-4" href="https://help.openai.com/en/articles/8590148-memory-faq" target="_blank" rel="noopener noreferrer">OpenAI · Erinnerungen ↗</a>
      <a className="underline underline-offset-4" href="https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt" target="_blank" rel="noopener noreferrer">OpenAI · Eigene Vorgaben ↗</a>
      <a className="underline underline-offset-4" href="https://ai.google.dev/gemini-api/docs/prompting-strategies" target="_blank" rel="noopener noreferrer">Google · Prompts & Einstellungen ↗</a>
    </div>
  </div>;
}

function Reveal({ open, onClick }: { open: boolean; onClick: () => void }) {
  return <Button variant="outline" className="h-14 px-6 text-[25px]" aria-expanded={open} onClick={onClick}><Eye />{open ? "Beispiele ausblenden" : "Beispiele zeigen"}</Button>;
}

export function DifferentAIsSlide() {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const item = answerDifferenceReasons[selected];
  if (!item) return null;
  return <Frame title="Warum antworten KIs unterschiedlich?" intro="Derselbe Satz trifft auf andere Modelle, Regeln und Informationen – wie eine Frage an verschiedene Lehrkräfte.">
    <div className="grid grid-cols-5 gap-4 mb-10">{answerDifferenceReasons.map((reason, i) => <Button key={reason.title} variant={i === selected ? "default" : "outline"} className="h-20 text-[28px]" aria-pressed={i === selected} onClick={() => setSelected(i)}>{reason.title}</Button>)}</div>
    <motion.div key={selected} initial={{ opacity: 0, y: reduced ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-[1.1fr_1fr] gap-14 min-h-[360px]">
      <div><GitCompareArrows className="size-14 text-gold mb-5" /><h3 className="text-[42px] text-gold mb-5">{item.title}</h3><p className="text-[34px] leading-snug">{item.explanation}</p></div>
      <div className="border-l border-border pl-12"><div className="text-[24px] text-muted-foreground mb-5">Anschauliches Beispiel · keine gemessene Tool-Rangliste</div><p className="text-[34px] leading-snug">{item.example}</p><p className="text-[27px] leading-snug text-muted-foreground mt-8">{item.caveat}</p></div>
    </motion.div>
    <p className="text-[29px] border-t border-border pt-6 mt-8"><span className="text-gold">Merksatz: </span>Gleicher sichtbarer Prompt ≠ gleiche gesamte Ausgangslage.</p>
  </Frame>;
}

export function DifferentPeopleSlide() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const item = personContextExamples[selected];
  if (!item) return null;
  return <Frame title="Gleiches Modell – andere Person?" intro="Nicht die Person wirkt magisch auf die KI: Entscheidend ist, welcher zusätzliche Kontext tatsächlich verwendet wird.">
    <div className="flex items-center gap-5 mb-7 border-y border-border py-5"><Layers className="size-10 text-gold shrink-0" /><p className="text-[32px]">Identischer letzter Prompt: <span className="text-gold">„Erkläre Fotosynthese.“</span></p></div>
    <div className="grid grid-cols-4 gap-4 mb-7">{personContextExamples.map((entry, i) => <Button key={entry.title} variant={selected === i ? "default" : "outline"} aria-pressed={selected === i} className="h-16 text-[27px]" onClick={() => { setSelected(i); setOpen(false); }}>{entry.title}</Button>)}</div>
    <div className="grid grid-cols-2 gap-14 min-h-[295px]">
      <div><h3 className="text-[28px] text-gold mb-4">Was kommt zusätzlich an?</h3><p className="text-[30px] leading-snug">{item.context}</p><p className="text-[26px] text-muted-foreground leading-snug mt-6">{item.reason}</p></div>
      <div className="border-l border-border pl-10" aria-live="polite"><h3 className="text-[28px] text-gold mb-4">Mögliche Beispielantwort</h3><p className="text-[29px] leading-snug whitespace-pre-line">{open ? item.result : "Noch nicht eingeblendet."}</p></div>
    </div>
    <div className="flex gap-6 items-center mt-5"><Reveal open={open} onClick={() => setOpen(!open)} /><span className="text-[21px] text-muted-foreground">Didaktische Beispiele · keine Live-KI-Ausgaben</span></div>
    <p className="text-[25px] text-muted-foreground leading-snug mt-7">Personalisierung ist nicht dasselbe wie neues Modelltraining bei jeder Frage. Selbst mit gleichem Kontext sind Antworten nicht garantiert identisch; auch Version, Werkzeuge oder Zufall können mitwirken.</p>
  </Frame>;
}

export function SamePromptVariationSlide() {
  const [count, setCount] = useState(0);
  return <Frame title="Auch bei dir kann die Antwort variieren" intro="Gleiche Person, gleiches Modell, gleicher Prompt: Die Textausgabe muss trotzdem nicht wortgleich sein.">
    <div className="border-l-4 border-gold pl-8 mb-8"><div className="text-[23px] text-muted-foreground mb-3">Ein offener Auftrag</div><p className="text-[32px] leading-snug">„{variationPrompt}“</p></div>
    <div className="grid grid-cols-3 gap-8 mb-7">{variationSamples.map((sample, i) => <div key={sample} className="border-t border-border pt-5 min-h-[155px]"><div className="text-[24px] text-gold mb-4">Beispiel {i + 1}</div><p className="text-[34px] leading-snug" aria-live="polite">{count > i ? sample : "Noch nicht eingeblendet."}</p></div>)}</div>
    <div className="flex items-center gap-5"><Button variant="outline" className="h-14 text-[25px]" disabled={count === 3} onClick={() => setCount(count + 1)}><ArrowRight />Nächstes Beispiel</Button><Button variant="ghost" className="h-14 text-[25px]" disabled={count === 0} onClick={() => setCount(0)}><Shuffle />Zurücksetzen</Button><span className="text-[21px] text-muted-foreground">Vorbereitete Beispiele · keine echten Wiederholungen</span></div>
    <div className="grid grid-cols-2 gap-12 mt-10 border-t border-border pt-7"><div><h3 className="text-[30px] text-gold mb-4">Mehrere passende Fortsetzungen</h3><p className="text-[28px] leading-snug">Beim Erzeugen wird Schritt für Schritt Text ausgewählt. Zufall bei dieser Auswahl und technischer Rechenbetrieb können Unterschiede verursachen.</p></div><div><h3 className="text-[30px] text-gold mb-4">„Temperatur“ ist kein Wahrheitsregler</h3><p className="text-[28px] leading-snug">Wo verfügbar, steuert sie den Auswahlspielraum. Niedriger heißt nicht automatisch richtiger oder garantiert identisch. Viele Chat-Apps zeigen diesen Wert nicht an.</p></div></div>
  </Frame>;
}

export function AnswerDifferencesExperimentSlide() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState("idle");
  const item = answerComparisonExperiments[selected];
  if (!item) return null;
  async function copy() {
    try { await navigator.clipboard.writeText(comparisonPrompt); setCopyState("copied"); }
    catch { setCopyState("error"); }
  }
  return <Frame title="Testet es selbst – aber fair" intro="Drei kleine Versuche: nur eine Sache bewusst ändern und Unterschiede nicht vorschnell erklären.">
    <div className="flex gap-4 mb-7">{answerComparisonExperiments.map((entry, i) => <Button key={entry.title} aria-pressed={selected === i} variant={selected === i ? "default" : "outline"} className="h-16 px-7 text-[27px]" onClick={() => { setSelected(i); setOpen(false); }}>{entry.title}</Button>)}</div>
    <div className="grid grid-cols-[1.1fr_1fr] gap-12">
      <div><h3 className="text-[34px] text-gold mb-4">{item.question}</h3><p className="text-[27px] leading-snug mb-5">{item.change}</p><ol className="space-y-4">{item.steps.map((step, i) => <li key={step} className="flex gap-4 text-[26px] leading-snug"><span className="text-gold shrink-0">{i + 1}.</span>{step}</li>)}</ol></div>
      <div className="border-l border-border pl-10"><h3 className="text-[27px] text-gold mb-4">Gemeinsamer Test-Prompt</h3><p className="text-[29px] leading-snug select-text">„{comparisonPrompt}“</p><Button className="h-14 text-[24px] mt-6" variant="secondary" onClick={copy}>{copyState === "copied" ? <Check /> : <Clipboard />}{copyState === "copied" ? "Kopiert" : "Test-Prompt kopieren"}</Button><p role="status" className="text-[22px] text-muted-foreground mt-3">{copyState === "error" ? "Bitte den Prompt manuell markieren und kopieren." : ""}</p><p className="text-[24px] text-muted-foreground leading-snug mt-5">Notiert App, angezeigtes Modell, Datum, Vorgaben, Verlauf und Werkzeuge. Nicht sichtbare Einstellungen als unbekannt kennzeichnen.</p></div>
    </div>
    <div className="mt-7"><Button variant="outline" aria-expanded={open} className="h-14 text-[24px]" onClick={() => setOpen(!open)}><Eye />{open ? "Einordnung ausblenden" : "Einordnung zeigen"}</Button><p aria-live="polite" className="text-[25px] leading-snug text-muted-foreground mt-4 min-h-[70px]">{open ? item.conclusion : ""}</p></div>
  </Frame>;
}