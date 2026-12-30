import { motion } from "motion/react";
import { AlertOctagon, ShieldCheck } from "lucide-react";

const CASES = [
  {
    title: "Enkel-Trick 2.0",
    where: "Österreich · 2024",
    what: `Betrüger klonten die Stimme eines Sohnes aus einem TikTok-Video. Eltern überwiesen 24'000 € „Kaution".`,
    fix: "Geheimes Familien-Codewort vereinbaren. Bei Geld-Anrufen immer zurückrufen."
  },
  {
    title: "Deepfake-Bewerber",
    where: "EU-weit · 2024",
    what: `Personen bewarben sich per Video-Call mit Live-Face-Swap auf Remote-Jobs — danach Datenklau.`,
    fix: "Bei Remote-Hires Identitätsprüfung per Ausweis + Live-Geste verlangen."
  },
  {
    title: "Schulaufgaben blind übernommen",
    where: "BMS Wien · 2024",
    what: `Schüler reichte ChatGPT-Referat mit 4 erfundenen Quellen ein → Note 5 + Disziplinarverfahren.`,
    fix: "KI als Sparring nutzen, nie als Autor. Quellen IMMER selbst öffnen."
  },
  {
    title: "Firmen-Geheimnis im Chat",
    where: "Samsung · 2023",
    what: `Ingenieure luden Chip-Quellcode in ChatGPT. Daten landeten auf OpenAI-Servern → KI-Verbot.`,
    fix: "Firmen-Accounts nutzen. Code/Verträge anonymisieren oder lokale KI verwenden."
  },
];

export function MissbrauchSlide() {
  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      <div className="flex items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ scale: 0.85, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="w-20 h-20 rounded-2xl grid place-items-center"
            style={{ background: "color-mix(in oklab, #ef4444 18%, transparent)", border: "1px solid #ef4444" }}
          >
            <AlertOctagon className="w-10 h-10" style={{ color: "#ef4444" }} />
          </motion.div>
          <div>
            <div className="slide-kicker" style={{ color: "#ef4444" }}>Modul 5 · Reale Fälle</div>
            <h2 className="slide-title leading-none mt-2">Wenn KI gefährlich wird</h2>
          </div>
        </div>
        <div className="slide-body italic text-right max-w-[420px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 75%, transparent)" }}>
          Vier echte Geschichten —<br/>und wie du sie vermeidest.
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      <div className="mt-8 grid grid-cols-2 gap-5 flex-1 min-h-0">
        {CASES.map((c, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 120, damping: 16 }}
            className="rounded-2xl p-5 flex flex-col"
            style={{ background: "color-mix(in oklab, #ef4444 5%, transparent)", border: "1px solid color-mix(in oklab, #ef4444 40%, transparent)" }}
          >
            <div className="flex items-baseline justify-between gap-3 mb-2">
              <div className="slide-body-lg font-medium leading-tight" style={{ color: "#ef4444" }}>{c.title}</div>
              <div className="slide-kicker shrink-0" style={{ opacity: 0.7 }}>{c.where}</div>
            </div>
            <div className="slide-caption" style={{ lineHeight: 1.4 }}>{c.what}</div>

            <div className="mt-3 pt-3 flex items-start gap-2 border-t border-dashed"
                 style={{ borderColor: "color-mix(in oklab, #10b981 40%, transparent)" }}>
              <ShieldCheck className="w-4 h-4 mt-1 shrink-0" style={{ color: "#10b981" }} />
              <div className="slide-caption" style={{ lineHeight: 1.4, color: "color-mix(in oklab, var(--foreground) 90%, transparent)" }}>
                <span className="font-medium" style={{ color: "#10b981" }}>So vermeidest du es: </span>{c.fix}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
