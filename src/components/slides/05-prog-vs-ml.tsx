import { motion } from "motion/react";
import { Code, Sparkles, ArrowRight } from "lucide-react";

export function ProgrammingVsMLSlide() {
  return (
    <div className="w-full h-full px-32 py-28 flex flex-col">
      <div>
        <div className="slide-kicker mb-5">Der entscheidende Unterschied</div>
        <h2 className="slide-title">
          Klassische Programmierung <span className="text-muted-foreground font-light">vs.</span> <span className="text-gold-gradient">Machine Learning</span>
        </h2>
      </div>

      <div className="mt-20 grid grid-cols-[1fr_auto_1fr] gap-10 flex-1 items-stretch">
        <Box
          icon={<Code className="w-8 h-8" />}
          tag="Früher"
          title="Klassische Programmierung"
          inputs={["Daten", "Regeln"]}
          arrow="→ Computer"
          output="Antwort"
          delay={0.3}
        />

        <div className="flex items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}
            className="w-20 h-20 rounded-full grid place-items-center"
            style={{ background: "color-mix(in oklab, var(--gold) 14%, transparent)", border: "1px solid var(--gold)" }}
          >
            <ArrowRight className="w-8 h-8" style={{ color: "var(--gold)" }} />
          </motion.div>
        </div>

        <Box
          icon={<Sparkles className="w-8 h-8" />}
          tag="Heute"
          title="Machine Learning"
          inputs={["Daten", "Antworten"]}
          arrow="→ Computer"
          output="Regeln (das Modell)"
          highlight
          delay={0.7}
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        className="slide-body-lg text-center mt-10 text-muted-foreground"
      >
        Die KI lernt die Regeln <span className="text-gold-gradient font-medium">selbst</span> – aus Millionen Beispielen.
      </motion.p>
    </div>
  );
}

function Box(props: {
  icon: React.ReactNode; tag: string; title: string;
  inputs: string[]; arrow: string; output: string;
  highlight?: boolean; delay: number;
}) {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: props.delay, duration: 0.6 }}
      className="rounded-3xl p-10 flex flex-col"
      style={props.highlight
        ? { background: "linear-gradient(180deg, color-mix(in oklab, var(--gold) 14%, transparent), color-mix(in oklab, var(--gold) 3%, transparent))", border: "1px solid var(--gold)", boxShadow: "0 30px 80px -30px color-mix(in oklab, var(--gold) 40%, transparent)" }
        : { background: "color-mix(in oklab, var(--card) 80%, transparent)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-xl grid place-items-center gold-border"
             style={{ background: "color-mix(in oklab, var(--gold) 12%, transparent)", color: "var(--gold)" }}>
          {props.icon}
        </div>
        <div>
          <div className="slide-kicker">{props.tag}</div>
          <div className="slide-body-lg font-medium mt-1">{props.title}</div>
        </div>
      </div>

      <div className="space-y-3 mt-4">
        <div className="text-xs tracking-widest uppercase text-muted-foreground">Eingabe</div>
        <div className="flex gap-3 flex-wrap">
          {props.inputs.map((x) => (
            <span key={x} className="px-5 py-3 rounded-xl slide-body gold-border"
                  style={{ background: "color-mix(in oklab, var(--gold) 8%, transparent)" }}>{x}</span>
          ))}
        </div>
        <div className="text-xs tracking-widest uppercase text-muted-foreground mt-6">Ausgabe</div>
        <div className="slide-body-lg font-medium" style={{ color: "var(--gold)" }}>{props.output}</div>
      </div>
    </motion.div>
  );
}
