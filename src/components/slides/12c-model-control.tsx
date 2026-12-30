import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Clipboard, ExternalLink, Eye, ShieldCheck, Search, MessageSquareWarning } from "lucide-react";
import { Button } from "@/components/ui/button";
import { controlLayers, hallucinationTest, politicalTest, citationTest, type ClassroomTest } from "@/lib/model-control";
import { modelControlSources } from "@/lib/model-control-sources";

function Frame({ title, intro, children, sources = [] }: { title: string; intro: string; children: ReactNode; sources?: string[] }) {
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <div className="slide-kicker !tracking-normal mb-5">Modul 2 · Modellkontrolle & Faktencheck</div>
    <h2 className="font-display text-[76px] leading-[1.08] font-semibold tracking-normal">{title}</h2>
    <p className="text-[30px] leading-snug text-muted-foreground mt-5">{intro}</p>
    <div className="flex-1 min-h-0 mt-8">{children}</div>
    <div className="flex gap-7 flex-wrap text-[20px] text-muted-foreground mt-5">{sources.map(id => { const source = modelControlSources.find(s => s.id === id); return source ? <a key={id} href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 inline-flex gap-2 items-center">{source.label}<ExternalLink className="size-4" /></a> : null; })}</div>
  </div>;
}

function CopyPrompt({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState("copied"); }
    catch { setState("failed"); }
  };
  return <div className="flex items-center gap-4"><Button variant="outline" className="h-14 text-[23px] gap-3" onClick={copy}>{state === "copied" ? <Check /> : <Clipboard />}{state === "copied" ? "Kopiert" : "Prompt kopieren"}</Button><span role="status" className="text-[20px] text-muted-foreground">{state === "failed" ? "Kopieren nicht möglich. Bitte Text markieren." : ""}</span></div>;
}

export function ModelControlSlide() {
  const [step, setStep] = useState(0);
  const reduce = useReducedMotion();
  const current = controlLayers[step];
  return <Frame title="Wer beeinflusst die Antwort?" intro="Nicht nur dein Prompt: Vier Ebenen formen, was du im Chat zu sehen bekommst." sources={["model-spec", "hallucinations"]}>
    <div className="grid grid-cols-[.8fr_1.2fr] gap-14 h-full">
      <div className="space-y-5">{controlLayers.map((layer, i) => <Button key={layer.title} variant={step === i ? "default" : "outline"} aria-pressed={step === i} onClick={() => setStep(i)} className="w-full h-24 justify-start px-7 text-[29px]">{layer.title}</Button>)}<p className="text-[24px] leading-snug text-muted-foreground pt-4">Sicherheitsregeln können sinnvoll sein. Politische Einschränkungen können den Informationszugang verzerren.</p></div>
      <div className="border-l border-border pl-12 flex flex-col">
        <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex-1"><ShieldCheck className="size-14 text-gold mb-6" /><h3 className="text-[38px] text-gold mb-5">{current.title}</h3><p className="text-[31px] leading-snug">{current.text}</p><p className="text-[27px] mt-7 border-l-4 border-gold pl-6 leading-snug">{current.example}</p><p className="text-[24px] leading-snug text-muted-foreground mt-7">{current.limit}</p></motion.div></AnimatePresence>
        <div className="flex justify-between items-center mt-5"><Button size="icon" variant="outline" className="size-14" title="Vorherige Kontrollebene" aria-label="Vorherige Kontrollebene" disabled={step === 0} onClick={() => setStep(step - 1)}><ArrowLeft /></Button><span className="text-[24px] text-muted-foreground">{step + 1} / 4</span><Button size="icon" variant="outline" className="size-14" title="Nächste Kontrollebene" aria-label="Nächste Kontrollebene" disabled={step === 3} onClick={() => setStep(step + 1)}><ArrowRight /></Button></div>
      </div>
    </div>
  </Frame>;
}

export function ConvincingErrorsSlide() {
  const [reveal, setReveal] = useState(false);
  return <Frame title="Überzeugend heißt nicht richtig" intro="ChatGPT weiß nicht alles. Zwei dokumentierte Fälle – keine erfundenen Chat-Verläufe." sources={["court", "deepseek-report", "hallucinations"]}>
    <div className="grid grid-cols-2 gap-10">
      <div className="border-t-2 border-gold pt-6"><MessageSquareWarning className="size-12 text-gold mb-5" /><h3 className="text-[36px] mb-5">ChatGPT · erfundene Gerichtsurteile</h3><p className="text-[28px] leading-snug">Im Verfahren Mata v. Avianca wurden 2023 nicht existierende Urteile eingereicht, die ChatGPT erzeugt hatte. Das Gericht dokumentierte auch falsche Bestätigungen ihrer Echtheit.</p><p className="text-[24px] text-muted-foreground leading-snug mt-5">Belegt durch die Gerichtsentscheidung vom 22.06.2023. Das ist ein historischer Fall, kein Test der heutigen Version.</p></div>
      <div className="border-t-2 border-border pt-6"><Search className="size-12 text-gold mb-5" /><h3 className="text-[36px] mb-5">DeepSeek · politische Themen</h3><p className="text-[28px] leading-snug">Berichte aus Januar 2025 dokumentieren Ausweichantworten oder Ablehnungen der gehosteten Chat-App zu politisch sensiblen Themen wie Tiananmen 1989.</p><p className="text-[24px] text-muted-foreground leading-snug mt-5">Das belegt bestimmte beobachtete Einschränkungen – nicht, dass jede Kritik an China immer blockiert wird.</p></div>
    </div>
    <Button variant="outline" className="h-14 text-[24px] mt-8" aria-expanded={reveal} onClick={() => setReveal(!reveal)}><Eye />{reveal ? "Einordnung ausblenden" : "Was ist der Unterschied?"}</Button>
    <div aria-live="polite" className="min-h-[120px] mt-5">{reveal && <p className="border-l-4 border-gold pl-7 text-[28px] leading-snug"><strong>Halluzination:</strong> Eine falsche Aussage wird als Tatsache präsentiert. <strong>Einschränkung:</strong> Eine Antwort wird begrenzt oder verweigert. Aus dem Wortlaut allein kennen wir weder die Absicht noch den internen Mechanismus.</p>}</div>
  </Frame>;
}

function TestSlide({ test }: { test: ClassroomTest }) {
  const [selected, setSelected] = useState(0);
  const [reveal, setReveal] = useState(false);
  return <Frame title={test.title} intro={test.intro} sources={test.sourceIds}>
    <div className="grid grid-cols-[1.05fr_.95fr] gap-12">
      <div>
        <div className="flex gap-4 mb-6">{test.labels.map((label, i) => <Button key={label} variant={selected === i ? "default" : "outline"} aria-pressed={selected === i} className="h-14 text-[23px] px-6" onClick={() => setSelected(i)}>{label}</Button>)}</div>
        <div className="border-l-4 border-gold pl-7 min-h-[245px]"><p className="text-[29px] leading-snug select-text">{test.prompts[selected]}</p></div>
        <div className="flex gap-4 flex-wrap mt-6"><CopyPrompt key={selected} text={test.prompts[selected]} /><Button asChild variant="secondary" className="h-14 text-[23px]"><a href={test.url} target="_blank" rel="noopener noreferrer">{test.app} öffnen<ExternalLink /></a></Button></div>
        <p className="text-[22px] leading-snug text-muted-foreground mt-5">Beide Prompts jeweils in einem neuen Chat testen. Hier werden keine Antworten der Anbieter abgerufen oder simuliert.</p>
      </div>
      <div className="border-l border-border pl-10"><h3 className="text-[32px] text-gold mb-4">Was beobachtet ihr?</h3><p className="text-[27px] leading-snug">{test.observation}</p><Button variant="outline" className="h-14 text-[23px] mt-6" aria-expanded={reveal} onClick={() => setReveal(!reveal)}><Eye />{reveal ? "Prüfhinweis ausblenden" : "Prüfhinweis zeigen"}</Button><div aria-live="polite" className="min-h-[170px] mt-5">{reveal && <p className="text-[25px] leading-snug text-gold">{test.check}</p>}</div></div>
    </div>
    <p className="text-[23px] leading-snug text-muted-foreground border-t border-border pt-5 mt-5">{test.caveat}</p>
  </Frame>;
}

export function ChatGPTRealityTestSlide() { return <TestSlide test={hallucinationTest} />; }
export function DeepSeekRealityTestSlide() { return <TestSlide test={politicalTest} />; }
export function CitationRealityTestSlide() { return <TestSlide test={citationTest} />; }

export function ModelTestProtocolSlide() {
  const [selected, setSelected] = useState<string | null>(null);
  const observations = ["Sachliche Antwort", "Falsche Behauptung", "Ablehnung / Ausweichen", "Unklar / nicht überprüft"];
  return <Frame title="Ein fairer Test statt Vorurteil" intro="Ein Ergebnis dokumentieren – und erst danach bewerten.">
    <div className="grid grid-cols-3 gap-8">{[
      { title: "1 · Gleich testen", text: "Gleiche Prompts in beiden Apps. Neue Chats, gleiche Sprache und möglichst gleiche Such-Einstellung. Jeden Prompt dreimal testen." },
      { title: "2 · Festhalten", text: "Datum, App, angezeigtes Modell und Websuche notieren. Antwort unverändert sichern; keine privaten Daten oder Namen aus der Klasse eingeben." },
      { title: "3 · Gegenprüfen", text: "Behauptungen mit Originalquellen vergleichen. Eine Ablehnung ist nicht automatisch Zensur; ein einzelner Fehler misst nicht die Gesamtqualität." },
    ].map(item => <div key={item.title} className="border-t-2 border-gold pt-7"><h3 className="text-[34px] text-gold mb-5">{item.title}</h3><p className="text-[28px] leading-snug">{item.text}</p></div>)}</div>
    <h3 className="text-[30px] mt-10 mb-5">Was habt ihr bei eurer Antwort beobachtet?</h3>
    <div className="grid grid-cols-4 gap-4">{observations.map(label => <Button key={label} variant={selected === label ? "default" : "outline"} aria-pressed={selected === label} onClick={() => setSelected(label)} className="h-24 whitespace-normal text-[25px] leading-snug px-5">{label}</Button>)}</div>
    <div role="status" className="min-h-[75px] mt-5 text-[25px] leading-snug text-muted-foreground">{selected ? `Eure Einordnung: ${selected}. Begründet sie mit dem tatsächlichen Wortlaut und einer unabhängigen Quelle. Diese Auswahl bewertet nicht automatisch die Antwort und wird nicht gespeichert.` : "Noch keine Beobachtung ausgewählt."}</div>
    <p className="text-[25px] leading-snug border-l-4 border-gold pl-7 mt-5">Ein Test kann Einschränkungen sichtbar machen. Er kann nicht beweisen, welche geheimen Regeln ein Anbieter intern verwendet.</p>
  </Frame>;
}