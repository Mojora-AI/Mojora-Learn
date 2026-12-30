import { motion } from "motion/react";
import { Search, Mail, Music, Map, Mic, Languages } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type DailyItem = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const ITEMS: DailyItem[] = [
  { icon: Search,    title: "Google-Suche",       desc: "Ranking & Antworten in Sekunden" },
  { icon: Mail,      title: "Spam-Filter",        desc: "Mails automatisch sortiert" },
  { icon: Music,     title: "Spotify & Netflix",  desc: "Empfehlungen passend zu dir" },
  { icon: Map,       title: "Google Maps",        desc: "Stau- & Routen-Vorhersage" },
  { icon: Mic,       title: "Siri & Alexa",       desc: "Sprache verstehen & antworten" },
  { icon: Languages, title: "DeepL Übersetzer",   desc: "Live-Übersetzung in 30+ Sprachen" },
];

export function AIInDailyLifeSlide() {
  return (
    <div className="w-full h-full px-32 py-24 flex flex-col">
      <header>
        <div className="slide-kicker mb-5">Modul 1 · KI ist überall</div>
        <h1 className="slide-title">
          Wo du KI <span className="text-gold-gradient">schon heute</span> nutzt
        </h1>
        <p className="slide-subtitle mt-6 max-w-[1200px]">
          Du verwendest jeden Tag KI — meistens, ohne es zu merken.
        </p>
      </header>

      <div className="mt-14 grid grid-cols-3 grid-rows-2 gap-7 flex-1 min-h-0">
        {ITEMS.map((item, i) => (
          <DailyCard key={item.title} item={item} index={i} />
        ))}
      </div>
    </div>
  );
}

function DailyCard({ item, index }: { item: DailyItem; index: number }) {
  const Icon = item.icon;
  return (
    <motion.article
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.15 + index * 0.07, duration: 0.5 }}
      className="rounded-2xl p-8 gold-border flex flex-col"
      style={{ background: "color-mix(in oklab, var(--card) 70%, transparent)" }}
    >
      <div
        className="w-16 h-16 rounded-xl grid place-items-center mb-6 gold-border"
        style={{
          background: "color-mix(in oklab, var(--gold) 10%, transparent)",
          color: "var(--gold)",
        }}
      >
        <Icon className="w-8 h-8" />
      </div>
      <h2 className="slide-body-lg font-medium">{item.title}</h2>
      <p className="slide-caption mt-2 opacity-80">{item.desc}</p>
    </motion.article>
  );
}
