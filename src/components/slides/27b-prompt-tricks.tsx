import { WandSparkles, ShieldCheck, ListChecks } from "lucide-react";
import { promptTricks } from "@/lib/prompt-workshop";
import { PromptComparison } from "./_principle";

const sources = [
  { name: "OpenAI · Prompting", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
  { name: "Anthropic · Prompting", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
  { name: "Google · Prompting", url: "https://ai.google.dev/gemini-api/docs/prompting-strategies" },
];
function TricksSlide({ group }: { group: number }) {
  const entries = [
    { title: "Rückfragen & Beispiele statt Raten", intro: "Zwei Kniffe für Aufgaben, bei denen der KI Angaben oder ein passendes Muster fehlen.", Icon: WandSparkles },
    { title: "Quellen begrenzen, Texte abgrenzen", intro: "Zwei Kniffe gegen erfundene Ergänzungen und Anweisungen im fremden Material.", Icon: ShieldCheck },
    { title: "Kriterien & Etappen statt Zufall", intro: "Zwei Kniffe, mit denen du die Qualität und den Arbeitsablauf mitbestimmst.", Icon: ListChecks },
  ];
  const entry = entries[group];
  return <div className="w-full h-full px-24 pt-16 pb-28 flex flex-col">
    <div className="slide-kicker !tracking-normal mb-4">Modul 3 · Prompt-Kniffe {group + 1} / 3</div>
    <div className="flex gap-5 items-center"><entry.Icon className="size-12 text-gold shrink-0" /><h2 className="font-display text-[64px] leading-snug font-semibold tracking-normal">{entry.title}</h2></div>
    <p className="text-[28px] leading-snug text-muted-foreground mt-3 mb-8">{entry.intro}</p>
    <PromptComparison examples={promptTricks[group]} />
    <div className="flex gap-8 mt-auto pt-4 text-[20px] text-muted-foreground">{sources.map(source => <a key={source.name} href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{source.name} ↗</a>)}</div>
  </div>;
}
export function PromptQuestionsExamplesSlide() { return <TricksSlide group={0} />; }
export function PromptSourceBoundariesSlide() { return <TricksSlide group={1} />; }
export function PromptCriteriaStagesSlide() { return <TricksSlide group={2} />; }