import { Target, UserCircle, FileText, LayoutTemplate, RefreshCw } from "lucide-react";
import { PrincipleSlide } from "./_principle";
import { principleExamples } from "@/lib/prompt-workshop";

export function PrincipleGoalSlide() {
  return <PrincipleSlide number={1} Icon={Target} title="Ziel definieren" subtitle="Sag, welches konkrete Ergebnis dir helfen soll." examples={principleExamples[0]} />;
}
export function PrincipleRoleSlide() {
  return <PrincipleSlide number={2} Icon={UserCircle} title="Rolle vergeben" subtitle="Lege das Verhalten fest – eine Rolle ist kein Beweis für Fachwissen." examples={principleExamples[1]} />;
}
export function PrincipleContextSlide() {
  return <PrincipleSlide number={3} Icon={FileText} title="Kontext liefern" subtitle="Nenne Vorwissen, Grenzen und relevante Fakten – nicht unnötige persönliche Daten." examples={principleExamples[2]} />;
}
export function PrincipleFormatSlide() {
  return <PrincipleSlide number={4} Icon={LayoutTemplate} title="Format vorgeben" subtitle="Bestimme Struktur, Länge und Vergleichskriterien." examples={principleExamples[3]} />;
}
export function PrincipleIterateSlide() {
  return <PrincipleSlide number={5} Icon={RefreshCw} title="Ergebnisse verbessern" subtitle="Sag genau, was sich ändern soll – und was erhalten bleiben muss." examples={principleExamples[4]} />;
}
