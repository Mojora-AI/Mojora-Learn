import { motion } from "motion/react";
import { Ghost, AlertTriangle, Search } from "lucide-react";

export function HalluzinationenSlide() {
  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      <div className="flex items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ y: -10, opacity: 0 }} animate={{ y: [0, -6, 0], opacity: 1 }}
            transition={{ y: { repeat: Infinity, duration: 2.4, ease: "easeInOut" }, opacity: { duration: 0.6 } }}
            className="w-20 h-20 rounded-2xl grid place-items-center"
            style={{ background: "color-mix(in oklab, #a855f7 18%, transparent)", border: "1px solid #a855f7" }}
          >
            <Ghost className="w-10 h-10" style={{ color: "#a855f7" }} />
          </motion.div>
          <div>
            <div className="slide-kicker" style={{ color: "#a855f7" }}>Modul 5 · Wahrheit</div>
            <h2 className="slide-title leading-none mt-2">KI halluziniert</h2>
          </div>
        </div>
        <div className="slide-body-lg italic text-right max-w-[460px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 80%, transparent)" }}>
          „Selbstbewusst —<br/>und manchmal komplett falsch."
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      <div className="mt-10 grid grid-cols-[1fr_1fr] gap-8 flex-1 min-h-0">
        {/* Why */}
        <motion.div
          initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="slide-kicker mb-4">Warum passiert das?</div>
          <p className="slide-body" style={{ lineHeight: 1.35 }}>
            KI rät das wahrscheinlich nächste Wort — nicht das wahre. Wenn sie etwas nicht weiss, <span className="text-gold-gradient font-medium">erfindet sie souverän</span>, statt zuzugeben „keine Ahnung".
          </p>

          <div className="mt-6 space-y-3">
            {[
              { t: "Erfundene Quellen", d: "Studien, Urteile, Autoren — die es nicht gibt." },
              { t: "Falsche Zahlen", d: "Statistiken klingen plausibel, sind aber halluziniert." },
              { t: "Halbe Wahrheiten", d: "Mischt richtige Fakten mit falschen Details." },
            ].map((x, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.08 }}
                className="flex items-start gap-3 p-3 rounded-lg"
                style={{ background: "color-mix(in oklab, #a855f7 7%, transparent)", border: "1px solid color-mix(in oklab, #a855f7 30%, transparent)" }}
              >
                <AlertTriangle className="w-5 h-5 mt-1 shrink-0" style={{ color: "#a855f7" }} />
                <div>
                  <div className="slide-body font-medium leading-tight">{x.t}</div>
                  <div className="slide-caption mt-1" style={{ opacity: 0.85 }}>{x.d}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How to check */}
        <motion.div
          initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          className="rounded-2xl p-7 flex flex-col"
          style={{ background: "color-mix(in oklab, var(--gold) 7%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 45%, transparent)" }}
        >
          <div className="flex items-center gap-3 mb-4">
            <Search className="w-6 h-6" style={{ color: "var(--gold)" }} />
            <div className="slide-kicker" style={{ color: "var(--gold)" }}>Der 3-Sekunden-Check</div>
          </div>

          <div className="space-y-3 flex-1">
            {[
              { n: "1", t: "Frag die KI selbst", d: `„Bist du dir sicher? Nenn mir die Quelle mit Link."` },
              { n: "2", t: "Quergegen prüfen", d: "Mit Perplexity oder Google nach 2 unabhängigen Quellen suchen." },
              { n: "3", t: "Bei Zahlen & Zitaten", d: "Immer die Original-Quelle öffnen — nicht der KI vertrauen." },
            ].map((s, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 + i * 0.1 }}
                className="flex items-start gap-4 p-3 rounded-lg"
                style={{ background: "color-mix(in oklab, var(--card) 50%, transparent)" }}
              >
                <div className="w-9 h-9 rounded-full grid place-items-center shrink-0 font-display"
                     style={{ background: "var(--gold)", color: "var(--ink)", fontSize: 18 }}>
                  {s.n}
                </div>
                <div>
                  <div className="slide-body font-medium leading-tight">{s.t}</div>
                  <div className="slide-caption mt-1" style={{ opacity: 0.85 }}>{s.d}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-dashed slide-caption italic"
               style={{ borderColor: "color-mix(in oklab, var(--gold) 40%, transparent)", color: "color-mix(in oklab, var(--foreground) 75%, transparent)" }}>
            Realer Fall: US-Anwalt Steven Schwartz reichte ChatGPT-Recherche mit 6 erfundenen Urteilen ein → 5'000 $ Strafe + Berufsverbot-Drohung.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
