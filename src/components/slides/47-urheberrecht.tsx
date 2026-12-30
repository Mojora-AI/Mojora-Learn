import { motion } from "motion/react";
import { Copyright, Image, FileText, Music } from "lucide-react";

export function UrheberrechtSlide() {
  return (
    <div className="w-full h-full px-20 py-14 flex flex-col">
      <div className="flex items-end justify-between gap-8">
        <div className="flex items-center gap-5">
          <motion.div
            initial={{ rotate: -10, scale: 0.85, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 14 }}
            className="w-20 h-20 rounded-2xl grid place-items-center"
            style={{ background: "color-mix(in oklab, var(--gold) 15%, transparent)", border: "1px solid var(--gold)" }}
          >
            <Copyright className="w-10 h-10" style={{ color: "var(--gold)" }} />
          </motion.div>
          <div>
            <div className="slide-kicker">Modul 5 · Recht</div>
            <h2 className="slide-title leading-none mt-2">Urheberrecht im KI-Zeitalter</h2>
          </div>
        </div>
        <div className="slide-body-lg italic text-right max-w-[460px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 80%, transparent)" }}>
          „Wem gehört,<br/>was die KI macht?"
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      <div className="mt-10 grid grid-cols-3 gap-6">
        {[
          { Icon: Image, title: "Bilder", in: "KI lernt mit Millionen Bildern aus dem Netz — auch geschützten.", out: "Generierte Bilder sind in der EU meist nicht urheberrechtlich geschützt." },
          { Icon: FileText, title: "Texte", in: "Trainiert auf Büchern, Artikeln, Websites — viele Klagen offen.", out: "Du darfst nutzen, aber als Eigenleistung deklarieren ist Täuschung." },
          { Icon: Music, title: "Musik & Stimmen", in: "Stimm-Klone bekannter Personen brauchen Zustimmung.", out: "Stimmklone ohne Erlaubnis können Rechte verletzen; nicht ohne Zustimmung verwenden." },
        ].map(({ Icon, title, in: inText, out }, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 120, damping: 16 }}
            className="rounded-2xl p-6 gold-border"
            style={{ background: "color-mix(in oklab, var(--gold) 5%, transparent)" }}
          >
            <Icon className="w-8 h-8 mb-4" style={{ color: "var(--gold)" }} />
            <div className="slide-body-lg font-medium" style={{ color: "var(--gold)" }}>{title}</div>
            <div className="slide-caption mt-3" style={{ lineHeight: 1.4, opacity: 0.85 }}>
              <span className="font-medium">Input:</span> {inText}
            </div>
            <div className="slide-caption mt-2" style={{ lineHeight: 1.4 }}>
              <span className="font-medium">Output:</span> {out}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }}
          className="rounded-xl p-6"
          style={{ background: "color-mix(in oklab, var(--card) 60%, transparent)", border: "1px solid color-mix(in oklab, var(--gold) 30%, transparent)" }}
        >
          <div className="slide-kicker mb-3" style={{ color: "var(--gold)" }}>Faustregeln</div>
          <div className="space-y-2 slide-body" style={{ lineHeight: 1.35 }}>
            <div>• KI-Text in Schule/Uni → <span className="font-medium">deklarieren</span>, sonst Täuschung.</div>
            <div>• KI-Bild kommerziell → Lizenz des Tools prüfen (Midjourney ≠ DALL-E ≠ Adobe).</div>
            <div>• Echte Personen abbilden → Persönlichkeitsrecht beachten.</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }}
          className="rounded-xl p-6"
          style={{ background: "color-mix(in oklab, #ef4444 6%, transparent)", border: "1px solid color-mix(in oklab, #ef4444 40%, transparent)" }}
        >
          <div className="slide-kicker mb-3" style={{ color: "#ef4444" }}>Reale Beispiele</div>
          <div className="space-y-2 slide-body" style={{ lineHeight: 1.35 }}>
            <div>• <span className="font-medium">Getty Images vs. Stability AI</span> — Klage wegen Trainings-Daten.</div>
            <div>• <span className="font-medium">Deepfake Taylor Swift</span> — Plattformen weltweit gesperrt.</div>
            <div>• <span className="font-medium">Schüler-Maturaarbeit</span> mit ChatGPT → Note 1 entzogen.</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
