import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { scenarios } from "@/lib/privacy-practice";
import { localFeedback } from "@/lib/privacy-feedback";
export function PrivacyFeedbackDialog({ caseIndex, onClose }: { caseIndex: number | null; onClose: () => void }) {
 const [decision, setDecision] = useState<"ok" | "riskant" | null>(null);
 const [revealed, setRevealed] = useState(false);
 useEffect(() => { setDecision(null); setRevealed(false); }, [caseIndex]);
 const scenario = caseIndex === null ? null : scenarios[caseIndex];
 const result = scenario && decision && revealed ? localFeedback(caseIndex!, decision) : null;
 return <Dialog open={Boolean(scenario)} onOpenChange={open => { if (!open) onClose(); }}>
  <DialogContent className="max-w-3xl">
   <DialogTitle>Dein Lernfeedback</DialogTitle>
   <DialogDescription>{scenario?.situation}</DialogDescription>
   <p>Überlege, wie du deine Entscheidung begründen würdest. Du musst keine persönlichen Angaben oder Texte eingeben.</p>
   <div className="flex gap-3"><Button variant={decision === "ok" ? "default" : "outline"} onClick={() => {setDecision("ok");setRevealed(false);}}>OK</Button><Button variant={decision === "riskant" ? "default" : "outline"} onClick={() => {setDecision("riskant");setRevealed(false);}}>Riskant</Button></div>
   <Button disabled={!decision} onClick={() => setRevealed(true)}>Lösung zeigen</Button>
   {result && <div role="status" className="rounded border p-4"><b>{result.correct ? "Gut erkannt." : "Überlege noch einmal."}</b><p>{result.explanation}</p></div>}
   <p className="text-sm text-muted-foreground">Fest hinterlegtes Lernfeedback, keine KI-Korrektur oder Rechtsberatung. Alles bleibt in deinem Browser; es wird nichts versendet.</p>
  </DialogContent>
 </Dialog>;
}
