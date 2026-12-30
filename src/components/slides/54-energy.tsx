import { motion } from "motion/react";
import { Brain, Zap, MessageCircle, Server } from "lucide-react";

export function EnergySlide() {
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
            <Zap className="w-10 h-10" style={{ color: "#10b981" }} />
          </motion.div>
          <div>
            <div className="slide-kicker" style={{ color: "#10b981" }}>Energie · Vergleich</div>
            <h2 className="slide-title leading-none mt-2">Dein Gehirn vs. KI</h2>
          </div>
        </div>
        <div className="slide-body italic text-right max-w-[420px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 75%, transparent)" }}>
          Quellen: IEA, Univ. Massachusetts,<br/>Google Research (2024)
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      {/* Two-side comparison */}
      <div className="mt-10 grid grid-cols-2 gap-8 flex-1 min-h-0">
        {/* Brain */}
        <motion.div
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl p-7 flex flex-col"
          style={{ background: "color-mix(in oklab, #10b981 8%, transparent)", border: "1px solid color-mix(in oklab, #10b981 45%, transparent)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <Brain className="w-9 h-9" style={{ color: "#10b981" }} />
            <div className="slide-body-lg font-medium" style={{ color: "#10b981" }}>Dein Gehirn</div>
          </div>

          <div className="space-y-5">
            <Stat color="#10b981" big="20 Watt" sub="Dauerleistung — wie eine LED-Lampe." />
            <Stat color="#10b981" big="~ 0,3 Wh" sub="Ein 10-Min-Gespräch zu führen." />
            <Stat color="#10b981" big="100 Mrd." sub="Neuronen arbeiten parallel — komplett ohne Kühlung." />
          </div>

          <div className="mt-auto pt-5 slide-caption italic" style={{ opacity: 0.85 }}>
            Ein Pausenbrot reicht für einen halben Schultag Denken.
          </div>
        </motion.div>

        {/* AI */}
        <motion.div
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="rounded-2xl p-7 flex flex-col"
          style={{ background: "color-mix(in oklab, #ef4444 8%, transparent)", border: "1px solid color-mix(in oklab, #ef4444 45%, transparent)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <Server className="w-9 h-9" style={{ color: "#ef4444" }} />
            <div className="slide-body-lg font-medium" style={{ color: "#ef4444" }}>Eine KI-Antwort</div>
          </div>

          <div className="space-y-5">
            <Stat color="#ef4444" big="~ 3 Wh" sub="Eine ChatGPT-Antwort — 10× mehr als Google-Suche." />
            <Stat color="#ef4444" big="~ 500 ml" sub="Wasser zur Kühlung pro 20-30 Fragen." />
            <Stat color="#ef4444" big="50 GWh" sub="Training von GPT-4 — Strom für 5'000 Haushalte/Jahr." />
          </div>

          <div className="mt-auto pt-5 slide-caption italic" style={{ opacity: 0.85 }}>
            Ein Tag intensives Chatten ≈ 1 Stunde Wäschetrockner.
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
        className="mt-6 rounded-xl p-5 flex items-start gap-4"
        style={{ background: "color-mix(in oklab, var(--gold) 7%, transparent)", border: "1px dashed var(--gold)" }}
      >
        <MessageCircle className="w-6 h-6 mt-1 shrink-0" style={{ color: "var(--gold)" }} />
        <div className="slide-body" style={{ lineHeight: 1.35 }}>
          KI ist <span className="font-medium">~10'000× energiehungriger</span> als dein Gehirn für dieselbe Aufgabe. Heisst nicht „nicht nutzen" — heisst <span className="text-gold-gradient font-medium">bewusst nutzen</span>. Nicht jede Frage braucht GPT-4.
        </div>
      </motion.div>
    </div>
  );
}

function Stat({ color, big, sub }: { color: string; big: string; sub: string }) {
  return (
    <div>
      <div className="font-display leading-none" style={{ color, fontSize: 56, fontWeight: 700 }}>{big}</div>
      <div className="slide-caption mt-2" style={{ lineHeight: 1.35 }}>{sub}</div>
    </div>
  );
}
