import { motion } from "motion/react";
import { Calculator, Camera, PlayCircle, Layers, Sparkles, Users } from "lucide-react";

const BRAND = "#7C5CFF";
const tint = (pct: number) => `color-mix(in oklab, ${BRAND} ${pct}%, transparent)`;

export function ThetaDeepSlide() {
  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      {/* Header */}
      <div className="flex items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ rotate: -8, scale: 0.9, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 14 }}
            className="w-20 h-20 rounded-2xl grid place-items-center shrink-0"
            style={{ background: tint(18), border: `1px solid ${BRAND}` }}
          >
            <Calculator className="w-10 h-10" style={{ color: BRAND }} />
          </motion.div>
          <div>
            <div className="slide-kicker" style={{ color: BRAND }}>
              Modul 4 · Superkraft Mathematik
            </div>
            <h2 className="slide-title leading-none mt-2">
              Theta.ai
            </h2>
          </div>
        </div>

        <div className="text-right max-w-[460px]">
          <div className="slide-body-lg italic leading-tight"
               style={{ color: "color-mix(in oklab, var(--foreground) 80%, transparent)" }}>
            „Mathe verstehen —<br/>nicht nur abschreiben."
          </div>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left"
      />

      {/* Three big feature cards */}
      <div className="mt-10 grid grid-cols-3 gap-6">
        {[
          { Icon: Camera, title: "Foto → Lösung", text: "Aufgabe abfotografieren — Theta erkennt Formeln, auch handschriftlich." },
          { Icon: Layers, title: "Schritt für Schritt", text: "Jeden Rechenschritt einzeln aufklappen statt nur das Endergebnis." },
          { Icon: PlayCircle, title: "Lernvideo on demand", text: "60-Sek-Erklärvideo zu genau deiner Aufgabe — auf Knopfdruck." },
        ].map(({ Icon, title, text }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 120, damping: 16 }}
            className="rounded-2xl p-7"
            style={{ background: tint(8), border: `1px solid ${tint(45)}` }}
          >
            <Icon className="w-9 h-9 mb-4" style={{ color: BRAND }} />
            <div className="slide-body-lg font-medium leading-tight" style={{ color: BRAND }}>
              {title}
            </div>
            <div className="slide-body mt-3" style={{ lineHeight: 1.3 }}>{text}</div>
          </motion.div>
        ))}
      </div>

      {/* Bottom row: when to use + live workshop callout */}
      <div className="mt-10 grid grid-cols-[1.2fr_1fr] gap-6 flex-1 min-h-0">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5" style={{ color: "var(--gold)" }} />
            <div className="slide-kicker">Wann lohnt es sich?</div>
          </div>
          <div className="space-y-3">
            {[
              "Du verstehst eine Aufgabe nicht — und brauchst nicht die Lösung, sondern den Weg.",
              "Prüfungsvorbereitung: 10 ähnliche Aufgaben generieren und durchüben.",
              "Du musst einem Mitschüler etwas erklären — Video teilen statt tippen.",
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-start gap-4"
              >
                <div className="w-2 h-2 rounded-full mt-4 shrink-0" style={{ background: BRAND }} />
                <div className="slide-body" style={{ lineHeight: 1.35 }}>{s}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 140, damping: 16 }}
          className="rounded-2xl p-7 flex flex-col justify-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${tint(22)}, ${tint(6)})`,
            border: `1px dashed ${BRAND}`,
          }}
        >
          <Users className="w-8 h-8 mb-3" style={{ color: BRAND }} />
          <div className="slide-kicker mb-2" style={{ color: BRAND }}>Jetzt live</div>
          <div className="slide-body-lg font-medium leading-tight">
            Bring deine eigene Aufgabe mit
          </div>
          <div className="slide-body mt-3" style={{ lineHeight: 1.35, color: "color-mix(in oklab, var(--foreground) 80%, transparent)" }}>
            Wir probieren Theta gemeinsam aus — mit echten Beispielen aus eurer Schule oder Lehre.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
