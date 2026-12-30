import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldAlert, Fingerprint, Siren, BookOpen, Landmark } from "lucide-react";
import { whyGdpr, dataItems, scenarios, gdprRules, aiActTimeline, article4Points, type DataClass } from "@/lib/privacy-practice";
import { PrivacyFeedbackDialog } from "@/components/PrivacyFeedbackDialog";
import { Button } from "@/components/ui/button";
import { MessageSquareText } from "lucide-react";

function Header({ kicker, title, Icon }: { kicker: string; title: string; Icon: typeof ShieldAlert }) {
  return <>
    <div className="slide-kicker !tracking-normal mb-4">{kicker}</div>
    <div className="flex gap-5 items-center mb-8"><Icon className="size-12 text-gold shrink-0" /><h2 className="font-display text-[60px] leading-snug font-semibold">{title}</h2></div>
  </>;
}

export function WhyGdprSlide() {
  const [i, setI] = useState(0);
  const w = whyGdpr[i];
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 5 · DSGVO · Warum?" title="Warum ist Datenschutz so wichtig?" Icon={ShieldAlert} />
    <div className="grid grid-cols-[420px_1fr] gap-12 flex-1">
      <div className="flex flex-col gap-3">{whyGdpr.map((x, k) => <button key={x.title} onClick={() => setI(k)} className={`text-left px-6 py-4 rounded-2xl text-[27px] border-2 transition-colors ${k === i ? "bg-gold text-background border-gold" : "border-border hover:border-gold"}`}>{k + 1}. {x.title}</button>)}</div>
      <AnimatePresence mode="wait"><motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="border-l-4 border-gold pl-10 flex flex-col justify-center">
        <h3 className="font-display text-[52px] font-semibold mb-6">{w.title}</h3>
        <p className="text-[34px] leading-snug mb-10">{w.text}</p>
        <div className="rounded-2xl border border-border p-7"><div className="text-[23px] text-gold mb-2">Beispiel aus dem Alltag</div><p className="text-[29px] leading-snug text-muted-foreground">{w.example}</p></div>
      </motion.div></AnimatePresence>
    </div>
  </div>;
}

const clsLabel: Record<DataClass, string> = { normal: "Personenbezogen", sensibel: "Besonders sensibel", unbedenklich: "Unbedenklich" };

export function SensitiveDataSlide() {
  const [guess, setGuess] = useState<Record<number, DataClass>>({});
  const [active, setActive] = useState<number | null>(null);
  const right = Object.entries(guess).filter(([k, v]) => dataItems[+k].cls === v).length;
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 5 · DSGVO Art. 4 & Art. 9 · Spiel" title="Sortiere: Wie sensibel ist das?" Icon={Fingerprint} />
    <div className="grid grid-cols-[1fr_520px] gap-10 flex-1 min-h-0">
      <div className="grid grid-cols-2 gap-4 content-start">{dataItems.map((d, k) => {
        const g = guess[k]; const ok = g && g === d.cls;
        return <button key={d.label} onClick={() => setActive(k)} className={`text-left px-6 py-4 rounded-2xl border-2 text-[26px] transition-colors ${active === k ? "border-gold" : "border-border"} ${g ? (ok ? "bg-emerald-500/15" : "bg-red-500/15") : ""}`}>{g ? (ok ? "✓ " : "✗ ") : ""}{d.label}</button>;
      })}</div>
      <div className="border-l border-border pl-10 flex flex-col">
        {active === null ? <p className="text-[28px] text-muted-foreground">Klicke links auf einen Begriff und ordne ihn ein.</p> : <>
          <div className="text-[24px] text-muted-foreground mb-2">Begriff</div>
          <div className="text-[36px] font-semibold mb-6">{dataItems[active].label}</div>
          <div className="flex flex-col gap-3 mb-6">{(Object.keys(clsLabel) as DataClass[]).map(c => <button key={c} onClick={() => setGuess({ ...guess, [active]: c })} className={`px-6 py-3 rounded-full border-2 text-[25px] ${guess[active] === c ? "bg-gold text-background border-gold" : "border-border hover:border-gold"}`}>{clsLabel[c]}</button>)}</div>
          {guess[active] && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[26px] leading-snug"><span className="text-gold">{clsLabel[dataItems[active].cls]}: </span>{dataItems[active].why}</motion.p>}
        </>}
        <div className="mt-auto text-[26px]"><span className="text-gold">Punkte:</span> {right} / {dataItems.length}</div>
      </div>
    </div>
  </div>;
}

export function PrivacyScenariosSlide() {
  const [ans, setAns] = useState<Record<number, boolean>>({});
  const [feedbackCase, setFeedbackCase] = useState<number | null>(null);
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 5 · Praxis · Darauf musst du aufpassen" title="OK oder riskant? – 6 echte Situationen" Icon={Siren} />
    <div className="grid grid-cols-2 gap-6">{scenarios.map((s, k) => {
      const a = ans[k];
      return <div key={k} className="border border-border rounded-2xl p-6 flex flex-col gap-4">
        <p className="text-[26px] leading-snug">{s.situation}</p>
        {a === undefined ? <div className="flex gap-3"><button onClick={() => setAns({ ...ans, [k]: true })} className="px-5 py-2 rounded-full border-2 border-emerald-500 text-[23px]">👍 OK</button><button onClick={() => setAns({ ...ans, [k]: false })} className="px-5 py-2 rounded-full border-2 border-red-500 text-[23px]">⚠️ Riskant</button></div>
          : <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-[23px] leading-snug text-muted-foreground"><span className={a === s.ok ? "text-emerald-500" : "text-red-500"}>{a === s.ok ? "Richtig! " : "Nicht ganz. "}</span>{s.answer}</motion.p>}
        <Button variant="outline" className="self-start h-10 text-[21px] px-4" onClick={() => setFeedbackCase(k)}><MessageSquareText />Begründen & Lernfeedback</Button>
      </div>;
    })}</div>
    <PrivacyFeedbackDialog caseIndex={feedbackCase} onClose={() => setFeedbackCase(null)} />
  </div>;
}

export function GdprArticlesSlide() {
  const [open, setOpen] = useState(0);
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 5 · DSGVO · Die wichtigsten Artikel" title="5 Artikel, die du kennen solltest" Icon={BookOpen} />
    <div className="flex gap-5 flex-1 items-stretch">{gdprRules.map((r, k) => (
      <motion.button key={r.art} layout onClick={() => setOpen(k)} className={`rounded-2xl border-2 p-7 text-left flex flex-col transition-colors ${k === open ? "flex-[2.5] border-gold" : "flex-1 border-border hover:border-gold"}`}>
        <div className="text-[26px] text-gold font-semibold">{r.art}</div>
        <div className="text-[32px] font-semibold mt-2">{r.title}</div>
        {k === open && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[30px] leading-snug mt-6">{r.text}</motion.p>}
      </motion.button>))}</div>
    <p className="text-[23px] text-muted-foreground mt-6">Vereinfachte Zusammenfassung für den Unterricht – keine Rechtsberatung.</p>
  </div>;
}

export function AIActArticle4Slide() {
  const [step, setStep] = useState(1);
  const [q, setQ] = useState(0);
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <Header kicker="Modul 5 · EU AI Act · Artikel 4" title="Artikel 4: Pflicht zur KI-Kompetenz" Icon={Landmark} />
    <div className="grid grid-cols-4 gap-4 mb-10">{aiActTimeline.map((t, k) => (
      <button key={t.date} onClick={() => setStep(k)} className={`text-left rounded-2xl border-2 p-5 transition-colors ${k === step ? "border-gold bg-gold/10" : "border-border hover:border-gold"}`}>
        <div className="text-[22px] text-gold">{t.date}</div><div className="text-[27px] font-semibold">{t.title}</div>
        {k === step && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[21px] leading-snug text-muted-foreground mt-2">{t.text}</motion.p>}
      </button>))}</div>
    <div className="grid grid-cols-[440px_1fr] gap-10 flex-1">
      <div className="flex flex-col gap-3">{article4Points.map((p, k) => <button key={p.q} onClick={() => setQ(k)} className={`text-left px-6 py-3 rounded-full border-2 text-[25px] ${k === q ? "bg-gold text-background border-gold" : "border-border hover:border-gold"}`}>{p.q}</button>)}</div>
      <AnimatePresence mode="wait"><motion.p key={q} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[34px] leading-snug border-l-4 border-gold pl-8 self-center">{article4Points[q].a}</motion.p></AnimatePresence>
    </div>
  </div>;
}
