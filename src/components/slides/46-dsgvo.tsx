import { motion } from "motion/react";
import { Lock, X, Check, AlertTriangle } from "lucide-react";

export function DSGVOSlide() {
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
            <Lock className="w-10 h-10" style={{ color: "var(--gold)" }} />
          </motion.div>
          <div>
            <div className="slide-kicker">Modul 5 · Recht</div>
            <h2 className="slide-title leading-none mt-2">DSGVO & deine Daten</h2>
          </div>
        </div>
        <div className="slide-body-lg italic text-right max-w-[460px]"
             style={{ color: "color-mix(in oklab, var(--foreground) 80%, transparent)" }}>
          „Alles, was du<br/>reinwirfst, ist draussen."
        </div>
      </div>

      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6 }}
        className="mt-6 w-full gold-line origin-left" />

      <div className="mt-10 grid grid-cols-2 gap-6 flex-1 min-h-0">
        <motion.div
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="rounded-2xl p-7"
          style={{ background: "color-mix(in oklab, #ef4444 8%, transparent)", border: "1px solid color-mix(in oklab, #ef4444 50%, transparent)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <X className="w-7 h-7" style={{ color: "#ef4444" }} />
            <div className="slide-body-lg font-medium" style={{ color: "#ef4444" }}>Niemals in den Chat</div>
          </div>
          <div className="space-y-3">
            {[
              "Namen, Adressen, Geburtsdaten von Kunden oder Mitschülern",
              "Krankenakten, Diagnosen, Therapieberichte",
              "Passwörter, IBAN, Kreditkarten, Kundenlisten",
              "Verträge mit echten Namen — vorher schwärzen",
              "Bewerbungsunterlagen anderer Personen",
            ].map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.06 }}
                className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full mt-3 shrink-0" style={{ background: "#ef4444" }} />
                <div className="slide-body" style={{ lineHeight: 1.3 }}>{t}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
          className="rounded-2xl p-7"
          style={{ background: "color-mix(in oklab, #10b981 8%, transparent)", border: "1px solid color-mix(in oklab, #10b981 50%, transparent)" }}
        >
          <div className="flex items-center gap-3 mb-5">
            <Check className="w-7 h-7" style={{ color: "#10b981" }} />
            <div className="slide-body-lg font-medium" style={{ color: "#10b981" }}>So machst du es sauber</div>
          </div>
          <div className="space-y-3">
            {[
              `Namen ersetzen: „Kunde A", „Mitarbeiter X", „Patient 1"`,
              "Zahlen verändern oder runden — Trend bleibt erhalten",
              "In Einstellungen: Chat-Verlauf für Training deaktivieren",
              "Firmen-Accounts (ChatGPT Team, Copilot) statt Privat-Login",
              "Bei Unsicherheit: keine echten Daten — Beispieldaten reichen",
            ].map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.06 }}
                className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full mt-3 shrink-0" style={{ background: "#10b981" }} />
                <div className="slide-body" style={{ lineHeight: 1.3 }}>{t}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
        className="mt-6 rounded-xl p-5 flex items-start gap-4"
        style={{ background: "color-mix(in oklab, var(--gold) 8%, transparent)", border: "1px dashed var(--gold)" }}
      >
        <AlertTriangle className="w-6 h-6 mt-1 shrink-0" style={{ color: "var(--gold)" }} />
        <div className="slide-body" style={{ lineHeight: 1.35 }}>
          <span className="font-medium">Reale Fälle:</span> Samsung-Ingenieure haben internen Quellcode in ChatGPT geladen — danach hat Samsung KI-Chats firmenweit verboten. Anwälte haben mit erfundenen Urteilen vor Gericht plädiert und Strafen kassiert. <span className="text-gold-gradient font-medium">Was du tippst, ist nicht privat.</span>
        </div>
      </motion.div>
    </div>
  );
}
