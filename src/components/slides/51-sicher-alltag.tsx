import { motion } from "motion/react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

const RULES = [
  { t: "Anonymisieren statt vermeiden", d: `Nutze KI — aber mit Platzhaltern. „Kunde A" statt „Müller GmbH".` },
  { t: "Quellen selbst öffnen", d: "Jede Zahl, jedes Zitat, jedes Gesetz: einmal selbst nachschauen." },
  { t: "Transparent sein", d: "Wenn du KI genutzt hast, sag es. Schule, Job, Kunden — alle danken es dir." },
  { t: "Firmen-Account statt Privat", d: "Berufliche Daten gehören in den Firmen-Tarif (ChatGPT Team, Copilot, Claude for Work)." },
  { t: "Training abschalten", d: `Einstellungen → Datenkontrollen → „Chats nicht zum Training verwenden".` },
  { t: "Kritisch bleiben", d: "Wenn die Antwort zu glatt klingt: 2. Meinung holen — andere KI oder Mensch." },
];

export function SicherAlltagSlide() {
  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      <div className="flex items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="w-20 h-20 rounded-2xl grid place-items-center"
            style={{ background: "color-mix(in oklab, #10b981 18%, transparent)", border: "1px solid #10b981" }}
          >
            <ShieldCheck className="w-10 h-10" style={{ color: "#10b981" }} />
          </motion.div>
          <div>
            <div className="slide-kicker" style={{ color: "#10b981" }}>Modul 5 · Praxis</div>
            <h2 className="slide-title leading-none mt-2">6 Regeln für deinen Alltag</h2>
          </div>
        </div>
        <div className="slide-body-lg italic text-right max-w-[460px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 80%, transparent)" }}>
          „Nicht weniger nutzen —<br/>klüger nutzen."
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      <div className="mt-10 grid grid-cols-2 gap-5 flex-1 min-h-0 content-start">
        {RULES.map((r, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -15 : 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 130, damping: 16 }}
            className="rounded-xl p-5 flex items-start gap-4"
            style={{ background: "color-mix(in oklab, #10b981 6%, transparent)", border: "1px solid color-mix(in oklab, #10b981 35%, transparent)" }}
          >
            <CheckCircle2 className="w-7 h-7 mt-0.5 shrink-0" style={{ color: "#10b981" }} />
            <div>
              <div className="slide-body-lg font-medium leading-tight">{r.t}</div>
              <div className="slide-caption mt-2" style={{ lineHeight: 1.4, opacity: 0.85 }}>{r.d}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
