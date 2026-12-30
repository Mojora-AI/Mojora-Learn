import { motion } from "motion/react";
import { Scale, MapPin } from "lucide-react";

const RISKS = [
  { level: "Unannehmbar", color: "#ef4444", desc: "Verboten", examples: "Social Scoring · manipulative KI · biometrische Massenüberwachung" },
  { level: "Hoch", color: "#f59e0b", desc: "Streng reguliert", examples: "KI im Bewerbungsverfahren · Medizin · Kreditvergabe · Schule" },
  { level: "Begrenzt", color: "#3b82f6", desc: "Transparenzpflicht", examples: "Chatbots · Deepfakes müssen gekennzeichnet sein" },
  { level: "Minimal", color: "#10b981", desc: "Frei nutzbar", examples: "Spam-Filter · KI in Spielen · einfache Empfehlungen" },
];

export function EUAIActSlide() {
  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      <div className="flex items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="w-20 h-20 rounded-2xl grid place-items-center"
            style={{ background: "color-mix(in oklab, #3b82f6 18%, transparent)", border: "1px solid #3b82f6" }}
          >
            <Scale className="w-10 h-10" style={{ color: "#3b82f6" }} />
          </motion.div>
          <div>
            <div className="slide-kicker" style={{ color: "#3b82f6" }}>Modul 5 · EU AI Act</div>
            <h2 className="slide-title leading-none mt-2">Die 4 Risiko-Klassen</h2>
          </div>
        </div>
        <div className="slide-body italic text-right max-w-[420px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 75%, transparent)" }}>
          Seit August 2024 in Kraft —<br/>schrittweise Anwendung; aktuelle Fristen prüfen.
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      {/* Pyramid */}
      <div className="mt-8 flex-1 min-h-0 grid grid-cols-[1.3fr_1fr] gap-8">
        <div className="flex flex-col gap-3 justify-center">
          {RISKS.map((r, i) => {
            const width = 60 + i * 12; // narrow on top = highest risk
            return (
              <motion.div
                key={r.level}
                initial={{ opacity: 0, scaleX: 0.6 }} animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.2 + i * 0.12, type: "spring", stiffness: 120, damping: 16 }}
                className="rounded-xl py-4 px-6 mx-auto flex items-center justify-between gap-6"
                style={{
                  width: `${width}%`,
                  background: `color-mix(in oklab, ${r.color} 12%, transparent)`,
                  border: `1px solid ${r.color}`,
                  transformOrigin: "center",
                }}
              >
                <div>
                  <div className="slide-body-lg font-medium leading-none" style={{ color: r.color }}>{r.level}</div>
                  <div className="slide-caption mt-1" style={{ opacity: 0.85 }}>{r.examples}</div>
                </div>
                <div className="slide-kicker shrink-0" style={{ color: r.color }}>{r.desc}</div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
          className="rounded-2xl p-6 flex flex-col"
          style={{ background: "color-mix(in oklab, var(--gold) 7%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 45%, transparent)" }}
        >
          <div className="flex items-center gap-3 mb-3">
            <MapPin className="w-6 h-6" style={{ color: "var(--gold)" }} />
            <div className="slide-kicker" style={{ color: "var(--gold)" }}>Was heisst das für Österreich?</div>
          </div>
          <div className="space-y-3 slide-body" style={{ lineHeight: 1.35 }}>
            <div>• <span className="font-medium">RTR & KommAustria</span> sind die nationalen Aufsichtsstellen.</div>
            <div>• <span className="font-medium">Verbote</span> (Social Scoring etc.) gelten seit Februar 2025.</div>
            <div>• <span className="font-medium">Schulen & Lehrbetriebe</span>: KI im Unterricht ist „Hochrisiko" — Transparenz Pflicht.</div>
            <div>• <span className="font-medium">Strafen</span>: bis 35 Mio. € oder 7 % vom weltweiten Umsatz.</div>
            <div>• <span className="font-medium">Du als Nutzer</span>: musst Deepfakes & KI-Inhalte kennzeichnen.</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
