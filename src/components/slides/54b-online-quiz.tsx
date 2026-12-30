import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Trophy, Check, X, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { quizQuestions, scoreQuiz, parseProgress, emptyProgress, QUIZ_STORAGE_KEY, type QuizProgress } from "@/lib/quiz";

export function OnlineQuizSlide() {
  const [p, setP] = useState<QuizProgress>(emptyProgress);
  const [loaded, setLoaded] = useState(false);
  const [i, setI] = useState(0);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    const saved = parseProgress(localStorage.getItem(QUIZ_STORAGE_KEY));
    setP(saved);
    const next = saved.answers.findIndex((a) => a === null);
    setI(next === -1 ? 0 : next);
    setShowResult(next === -1);
    setLoaded(true);
  }, []);

  const save = (n: QuizProgress) => { setP(n); localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(n)); };

  const answered = p.answers.filter((a) => a !== null).length;
  const score = scoreQuiz(p.answers);
  const q = quizQuestions[i];
  const chosen = p.answers[i];

  const choose = (k: number) => {
    if (chosen !== null) return;
    const answers = p.answers.map((a, j) => (j === i ? k : a));
    const done = answers.every((a) => a !== null);
    const s = scoreQuiz(answers);
    save({ answers, best: done ? Math.max(p.best, s) : p.best, attempts: done ? p.attempts + 1 : p.attempts });
  };
  const reset = () => { save({ ...emptyProgress(), best: p.best, attempts: p.attempts }); setI(0); setShowResult(false); };

  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <div className="slide-kicker !tracking-normal mb-4">Abschluss · Online-Quiz</div>
    <div className="flex items-center justify-between mb-8">
      <h2 className="font-display text-[60px] leading-snug font-semibold">Was weißt du über KI?</h2>
      <div className="flex items-center gap-6 text-[24px] text-muted-foreground">
        <span><Trophy className="inline size-7 text-gold mr-2" />Bestwert {p.best}/10</span>
        <span>Durchgänge {p.attempts}</span>
      </div>
    </div>

    <div className="flex gap-3 mb-8" aria-label="Fortschritt">
      {quizQuestions.map((qq, k) => {
        const a = p.answers[k];
        const cls = a === null ? "border-border" : a === qq.correct ? "bg-gold border-gold text-background" : "bg-destructive border-destructive text-destructive-foreground";
        return <button key={k} onClick={() => { setI(k); setShowResult(false); }} className={`size-14 rounded-full border-2 text-[22px] font-semibold ${cls} ${k === i && !showResult ? "ring-4 ring-gold/40" : ""}`}>{k + 1}</button>;
      })}
      <div className="ml-auto self-center text-[24px] text-muted-foreground">{answered}/10 beantwortet</div>
    </div>

    {loaded && <AnimatePresence mode="wait">
      {showResult ? (
        <motion.div key="result" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex-1 flex flex-col items-center justify-center text-center gap-6">
          <Trophy className="size-24 text-gold" />
          <div className="font-display text-[110px] leading-none font-semibold">{score} / 10</div>
          <p className="text-[32px] max-w-[1100px]">{score >= 9 ? "Hervorragend – du kennst dich richtig gut aus!" : score >= 6 ? "Gute Basis! Schau dir die rot markierten Fragen nochmal an." : "Guter Anfang – klick auf die roten Fragen und lies die Erklärungen."}</p>
          <p className="text-[22px] text-muted-foreground">Die Punktzahl ist keine Zertifizierung von KI-Kompetenz. Dein Fortschritt wird nur auf diesem Gerät gespeichert.</p>
          <button onClick={reset} className="mt-4 px-8 py-4 rounded-full bg-gold text-background text-[26px] font-semibold flex items-center gap-3"><RotateCcw className="size-7" />Nochmal versuchen</button>
        </motion.div>
      ) : (
        <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="flex-1 flex flex-col">
          <div className="text-[24px] text-gold mb-2">Frage {i + 1}</div>
          <p className="text-[40px] leading-snug font-semibold mb-8">{q.q}</p>
          <div className="flex flex-col gap-4">
            {q.options.map((o, k) => {
              const isRight = k === q.correct, isChosen = k === chosen;
              const state = chosen === null ? "border-border hover:border-gold" : isRight ? "border-gold bg-gold/15" : isChosen ? "border-destructive bg-destructive/15" : "border-border opacity-50";
              return <button key={k} onClick={() => choose(k)} disabled={chosen !== null} className={`text-left flex items-center gap-5 px-7 py-5 rounded-2xl border-2 text-[28px] transition ${state}`}>
                <span className="font-semibold text-gold w-8">{"ABC"[k]}</span><span className="flex-1">{o}</span>
                {chosen !== null && isRight && <Check className="size-8 text-gold" />}
                {chosen !== null && isChosen && !isRight && <X className="size-8 text-destructive" />}
              </button>;
            })}
          </div>
          {chosen !== null && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 text-[26px] border-l-4 border-gold pl-6"><span className="text-gold font-semibold">{chosen === q.correct ? "Richtig! " : "Nicht ganz. "}</span>{q.explain}</motion.p>}
          <div className="mt-auto flex justify-between pt-6">
            <button onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} className="px-6 py-3 rounded-full border-2 border-border text-[24px] flex items-center gap-2 disabled:opacity-40"><ChevronLeft className="size-6" />Zurück</button>
            {answered === 10
              ? <button onClick={() => setShowResult(true)} className="px-6 py-3 rounded-full bg-gold text-background text-[24px] font-semibold">Ergebnis anzeigen</button>
              : <button onClick={() => setI(Math.min(9, i + 1))} disabled={i === 9} className="px-6 py-3 rounded-full border-2 border-border text-[24px] flex items-center gap-2 disabled:opacity-40">Weiter<ChevronRight className="size-6" /></button>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>}
  </div>;
}
