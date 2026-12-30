import { motion } from "motion/react";
import { Users, Bot, Sparkles } from "lucide-react";

export function ReplaceHumanSlide() {
  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      <div className="flex items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="w-20 h-20 rounded-2xl grid place-items-center"
            style={{ background: "color-mix(in oklab, var(--gold) 15%, transparent)", border: "1px solid var(--gold)" }}
          >
            <Users className="w-10 h-10" style={{ color: "var(--gold)" }} />
          </motion.div>
          <div>
            <div className="slide-kicker">Die grosse Frage</div>
            <h2 className="slide-title leading-none mt-2">Ersetzt KI den Menschen?</h2>
          </div>
        </div>
        <div className="slide-body-lg italic text-right max-w-[520px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 80%, transparent)" }}>
          „Nicht die KI ersetzt dich —<br/>sondern jemand, der KI nutzt."
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      <div className="mt-10 grid grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl p-7 flex flex-col"
          style={{ background: "color-mix(in oklab, #3b82f6 8%, transparent)", border: "1px solid color-mix(in oklab, #3b82f6 45%, transparent)" }}
        >
          <Bot className="w-9 h-9 mb-4" style={{ color: "#3b82f6" }} />
          <div className="slide-body-lg font-medium" style={{ color: "#3b82f6" }}>Was KI sehr gut kann</div>
          <div className="mt-4 space-y-2 slide-body" style={{ lineHeight: 1.35 }}>
            <div>• Schnell zusammenfassen, übersetzen, formatieren</div>
            <div>• Texte und Code in Sekunden vorschlagen</div>
            <div>• Geduldig erklären, 1000 Varianten generieren</div>
            <div>• Wiederholbare Aufgaben automatisieren</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="rounded-2xl p-7 flex flex-col"
          style={{ background: "color-mix(in oklab, var(--gold) 8%, transparent)", border: "1px solid var(--gold)" }}
        >
          <Sparkles className="w-9 h-9 mb-4" style={{ color: "var(--gold)" }} />
          <div className="slide-body-lg font-medium" style={{ color: "var(--gold)" }}>Was nur du kannst</div>
          <div className="mt-4 space-y-2 slide-body" style={{ lineHeight: 1.35 }}>
            <div>• Verantwortung übernehmen für Entscheidungen</div>
            <div>• Echt fühlen, trösten, motivieren</div>
            <div>• Den richtigen Auftrag erkennen — und stoppen</div>
            <div>• Sinn geben, Werte setzen, Vertrauen aufbauen</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
        className="mt-6 rounded-xl p-5 text-center slide-body-lg"
        style={{ background: "color-mix(in oklab, var(--gold) 6%, transparent)", border: "1px dashed var(--gold)" }}
      >
        Angst ist der falsche Reflex. <span className="text-gold-gradient font-medium">Neugier und Verantwortung</span> sind die richtigen.
      </motion.div>
    </div>
  );
}
