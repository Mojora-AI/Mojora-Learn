import { useState } from "react";
import { Button } from "@/components/ui/button";
import { aiTools } from "@/lib/ai-tools";
import { ExternalLink } from "lucide-react";

export function ComparisonMatrixSlide() {
  const [group, setGroup] = useState(0);
  const visible = group === 0 ? aiTools.slice(0, 5) : aiTools.slice(5);
  return <div className="w-full h-full px-28 pt-20 pb-32 flex flex-col">
    <div className="slide-kicker mb-5">Modul 2 · Direkter Vergleich</div>
    <h2 className="slide-title !tracking-normal">Welches Tool <span className="text-gold-gradient">wofür?</span></h2>
    <p className="text-[36px] text-muted-foreground mt-5">Orientierung statt erfundener Punktzahlen – Ergebnisse selbst vergleichen.</p>
    <div className="flex gap-3 mt-7" role="group" aria-label="Toolgruppe">
      {["Die bisherigen fünf", "Sechs weitere Tools"].map((label, i) => <Button key={label} aria-pressed={group === i} onClick={() => setGroup(i)} variant={group === i ? "default" : "outline"} className="h-14 px-6 text-2xl">{label}</Button>)}
    </div>
    <table className="w-full mt-7 text-left table-fixed">
      <thead><tr className="border-b border-border text-gold text-2xl"><th className="w-[23%] py-4 font-medium">Chat-App / Modellfamilie</th><th className="w-[29%] font-medium">Möglicher Einsatz</th><th className="font-medium">Darauf achten</th><th className="w-16"><span className="sr-only">Quelle</span></th></tr></thead>
      <tbody>{visible.map(tool => <tr key={tool.id} className="border-b border-border h-[77px]"><th className="font-medium text-[28px] pr-5">{tool.name}<span className="block text-lg text-muted-foreground font-normal">{tool.model}</span></th><td className="text-[27px] pr-5">{tool.focus}</td><td className="text-[22px] leading-snug text-muted-foreground pr-4">{tool.caution}</td><td><Button asChild variant="ghost" size="icon" className="size-12"><a aria-label={`Quelle zu ${tool.name}`} title={`Quelle zu ${tool.name}`} href={tool.source} target="_blank" rel="noopener noreferrer"><ExternalLink /></a></Button></td></tr>)}</tbody>
    </table>
    <p className="text-xl text-muted-foreground mt-5">Stand: 27.10.2026 · Herstellerangaben, kein Leistungstest. Funktionen, Tarife und Zugänge ändern sich.</p>
  </div>;
}