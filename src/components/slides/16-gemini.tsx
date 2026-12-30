import { motion } from "motion/react";
import { Globe, Check, X } from "lucide-react";

export function GeminiSlide() {
  return (
    <div className="w-full h-full px-28 py-24 grid grid-cols-[1fr_1.2fr] gap-16 items-center">
      <div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl grid place-items-center"
               style={{ background: "color-mix(in oklab, #4285F4 18%, transparent)", border: "1px solid #4285F4" }}>
            <Globe className="w-8 h-8" style={{ color: "#4285F4" }} />
          </div>
          <div>
            <div className="slide-kicker">Google · seit 2023</div>
            <h2 className="slide-title leading-none mt-2">Gemini</h2>
          </div>
        </div>
        <p className="slide-subtitle text-muted-foreground mt-6 max-w-[700px]">
          Googles <span className="text-gold-gradient">multimodaler</span> Recherche-Profi — direkt mit der Google-Suche verzahnt.
        </p>

        <motion.div
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8 w-[220px] gold-line origin-left"
        />

        <div className="mt-8 space-y-3">
          <div className="slide-body">
            <span className="text-gold-gradient font-medium">Stärke:</span> Aktuelle Web-Daten, Bilder, Videos, YouTube — alles vernetzt.
          </div>
          <div className="slide-caption text-muted-foreground">
            Integriert in Gmail, Docs, Drive, Android und die Google-Suche.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="rounded-2xl p-6 gold-border" style={{ background: "color-mix(in oklab, var(--gold) 6%, transparent)" }}>
          <div className="slide-kicker mb-4" style={{ color: "var(--gold)" }}>Das kann er gut</div>
          {[
            "Tagesaktuelle Recherche",
            "Bilder & Videos analysieren",
            "YouTube-Videos zusammenfassen",
            "Bildgenerierung (Imagen)",
            "Direkter Google-Workspace-Zugriff",
          ].map((t, i) => (
            <motion.div key={t}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-start gap-3 slide-caption mb-2">
              <Check className="w-5 h-5 mt-1 shrink-0" style={{ color: "var(--gold)" }} strokeWidth={3} />
              <span>{t}</span>
            </motion.div>
          ))}
        </div>

        <div className="rounded-2xl p-6 border" style={{ borderColor: "color-mix(in oklab, var(--gold) 30%, transparent)", background: "color-mix(in oklab, var(--card) 60%, transparent)" }}>
          <div className="slide-kicker mb-4 text-muted-foreground">Grenzen</div>
          {[
            "Texte teils weniger natürlich",
            "Wechselnde Modell-Qualität",
            "Datenschutz: alles bei Google",
            "Antworten manchmal oberflächlich",
          ].map((t, i) => (
            <motion.div key={t}
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.08 }}
              className="flex items-start gap-3 slide-caption text-muted-foreground mb-2">
              <X className="w-5 h-5 mt-1 shrink-0" />
              <span>{t}</span>
            </motion.div>
          ))}
        </div>

        <div className="col-span-2 rounded-2xl p-5 flex items-center gap-4"
             style={{ background: "color-mix(in oklab, #4285F4 10%, transparent)", border: "1px solid #4285F4" }}>
          <div className="slide-kicker shrink-0" style={{ color: "#4285F4" }}>Ideal für</div>
          <div className="slide-body">Wer mit Google-Produkten arbeitet und aktuelle Infos braucht.</div>
        </div>
      </div>
    </div>
  );
}
