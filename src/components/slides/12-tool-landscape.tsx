import { motion, useReducedMotion } from "motion/react";
import { MessageSquare } from "lucide-react";
import { aiTools } from "@/lib/ai-tools";

export function ToolLandscapeSlide() {
  const reduce = useReducedMotion();
  return <div className="w-full h-full px-28 pt-20 pb-32 flex flex-col">
    <div className="slide-kicker mb-5">Modul 2 · Überblick</div>
    <h2 className="slide-title !tracking-normal">Die KI-Welt ist <span className="text-gold-gradient">größer.</span></h2>
    <p className="text-[38px] text-muted-foreground mt-5">Elf Chat-Apps – unterschiedliche Modelle, Werkzeuge und Schwerpunkte.</p>
    <div className="grid grid-cols-4 gap-5 mt-10">
      {aiTools.map((tool, i) => <motion.div key={tool.id} initial={{ opacity: 0, y: reduce ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .04 }} className="gold-border bg-card rounded-lg p-6 h-[168px]">
        <div className="flex items-center gap-3"><MessageSquare className="size-7 text-gold shrink-0" /><h3 className="text-[32px] font-medium">{tool.name}</h3></div>
        <p className="text-xl text-muted-foreground mt-3">{tool.maker}</p><p className="text-2xl text-gold mt-3">{tool.focus}</p>
      </motion.div>)}
    </div>
    <p className="slide-caption mt-7">Keine Rangliste: Das passende Tool hängt von deiner Aufgabe und deinem Zugang ab.</p>
  </div>;
}