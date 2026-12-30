import type { ComponentType } from "react";
import { TitleSlide } from "@/components/slides/01-title";
import { CopyrightSlide } from "@/components/slides/01b-copyright";
import { AgendaSlide } from "@/components/slides/02-agenda";
import { ModuleIntroSlide } from "@/components/slides/03-module1-intro";
import { WhatIsAISlide } from "@/components/slides/04-what-is-ai";
import { ProgrammingVsMLSlide } from "@/components/slides/05-prog-vs-ml";
import { MLDLNNSlide } from "@/components/slides/06-ml-dl-nn";
import { NeuralNetworkSlide } from "@/components/slides/07-neural-network";
import { LLMSlide } from "@/components/slides/08-llm";
import { HowMachinesLearnSlide } from "@/components/slides/08b-how-machines-learn";
import { WhyLearningSlide } from "@/components/slides/08c-why-learning";
import { DataMattersSlide } from "@/components/slides/08d-data-matters";
import { WhyDataSlide, WhereDataSlide } from "@/components/slides/08d2-why-data";
import { LLMInternalsSlide } from "@/components/slides/08e-llm-internals";
import { LLMTokensKidsSlide } from "@/components/slides/08f-llm-kids";
import { LLMTrainingKidsSlide } from "@/components/slides/08g-llm-training";
import { ReasoningKidsSlide } from "@/components/slides/08h-reasoning";
import { AnswerJourneySlide } from "@/components/slides/08i-answer-journey";
import { AIInDailyLifeSlide } from "@/components/slides/09-ai-daily-life";
import { Module1OutcomeSlide } from "@/components/slides/10-module1-outcome";
import { Module2IntroSlide } from "@/components/slides/11-module2-intro";
import { ToolLandscapeSlide } from "@/components/slides/12-tool-landscape";
import { ChatGPTSlide } from "@/components/slides/13-chatgpt";
import { ChatGPTDeepSlide } from "@/components/slides/13b-chatgpt-deep";
import { CopilotSlide } from "@/components/slides/14-copilot";
import { CopilotDeepSlide } from "@/components/slides/14b-copilot-deep";
import { ClaudeSlide } from "@/components/slides/15-claude";
import { ClaudeDeepSlide } from "@/components/slides/15b-claude-deep";
import { GeminiSlide } from "@/components/slides/16-gemini";
import { GeminiDeepSlide } from "@/components/slides/16b-gemini-deep";
import { PerplexitySlide } from "@/components/slides/17-perplexity";
import { PerplexityDeepSlide } from "@/components/slides/17b-perplexity-deep";
import { AppVsModelSlide, DeepSeekSlide, MistralSlide, MetaAISlide, QwenSlide, GrokSlide, KimiSlide } from "@/components/slides/17c-more-tools";
import { WhyVariantsSlide, ModelTrainingVariantsSlide, ModelControlSlide, LLMVsAgentSlide, WhyAgentsSlide, AgentLoopSlide, AgentSafetySlide } from "@/components/slides/12d-module2-steps";
import { ClaudeVariantsSlide, ModelChoiceSlide } from "@/components/slides/12b-model-variants";
import { ConvincingErrorsSlide, ChatGPTRealityTestSlide, CitationRealityTestSlide, DeepSeekRealityTestSlide, ModelTestProtocolSlide } from "@/components/slides/12c-model-control";
import { ComparisonMatrixSlide } from "@/components/slides/18-comparison-matrix";
import { WhichWhenSlide } from "@/components/slides/19-which-when";
import { GeneralAgentsSlide, TechnicalAgentsSlide } from "@/components/slides/19b-agents";
import { Module2OutcomeSlide } from "@/components/slides/20-module2-outcome";
import { Module3IntroSlide } from "@/components/slides/21-module3-intro";
import { PromptFormulaSlide } from "@/components/slides/22-prompt-formula";
import { PromptQuestionsExamplesSlide, PromptSourceBoundariesSlide, PromptCriteriaStagesSlide } from "@/components/slides/27b-prompt-tricks";
import { DifferentAIsSlide, DifferentPeopleSlide, SamePromptVariationSlide, AnswerDifferencesExperimentSlide } from "@/components/slides/27c-answer-differences";
import {
  PrincipleGoalSlide, PrincipleRoleSlide, PrincipleContextSlide,
  PrincipleFormatSlide, PrincipleIterateSlide,
} from "@/components/slides/23-27-principles";
import {
  ExerciseBewerbungSlide, ExerciseReferatSlide, ExerciseLernhilfeSlide,
  ExerciseTechBriefSlide, ExerciseRechercheSlide,
} from "@/components/slides/28-32-exercises";
import { PromptLabSlide, PromptRepairSlide, PowerPhrasesSlide } from "@/components/slides/32b-practice-lab";
import { StudyMethodsSlide, HelpVsCheatSlide, StudyHacksSlide } from "@/components/slides/36b-study-practice";
import { BattleIntroSlide } from "@/components/slides/33-battle-intro";
import { BattleResultSlide } from "@/components/slides/34-battle-result";
import { Module3OutcomeSlide } from "@/components/slides/35-module3-outcome";
import { ThetaDeepSlide } from "@/components/slides/36-theta-deep";
import { LovableDeepSlide } from "@/components/slides/37-lovable-deep";
import { Base44DeepSlide } from "@/components/slides/38-base44-deep";
import { Module4IntroSlide } from "@/components/slides/39-module4-intro";
import { SuperkraefteSlide } from "@/components/slides/40-superkraefte";
import { ExerciseQuizSlide } from "@/components/slides/41-ex-quiz";
import { ExerciseLernplanSlide } from "@/components/slides/42-ex-lernplan";
import { ExerciseHandsOnSlide } from "@/components/slides/43-ex-handson";
import { Module4OutcomeSlide } from "@/components/slides/44-module4-outcome";
import { Module5IntroSlide } from "@/components/slides/45-module5-intro";
import { DSGVOSlide } from "@/components/slides/46-dsgvo";
import { WhyGdprSlide, SensitiveDataSlide, PrivacyScenariosSlide, GdprArticlesSlide, AIActArticle4Slide } from "@/components/slides/46b-privacy-deep";
import { UrheberrechtSlide } from "@/components/slides/47-urheberrecht";
import { EUAIActSlide } from "@/components/slides/48-eu-ai-act";
import { HalluzinationenSlide } from "@/components/slides/49-halluzinationen";
import { MissbrauchSlide } from "@/components/slides/50-missbrauch";
import { SicherAlltagSlide } from "@/components/slides/51-sicher-alltag";
import { Module5OutcomeSlide } from "@/components/slides/52-module5-outcome";
import { ReplaceHumanSlide } from "@/components/slides/53-replace-human";
import { EnergySlide } from "@/components/slides/54-energy";
import { ThanksSlide } from "@/components/slides/55-thanks";
import { OnlineQuizSlide } from "@/components/slides/54b-online-quiz";

export type Slide = {
  id: string;
  title: string;
  section: string;
  notes?: string;
  Component: ComponentType;
};

export const slides: Slide[] = [
  { id: "title",         section: "Intro",     title: "Mojora AI NextGen",                    Component: TitleSlide },
  { id: "copyright",     section: "Intro",     title: "Urheberrecht & Impressum",             Component: CopyrightSlide },
  { id: "agenda",        section: "Intro",     title: "Die 5 Module",                         Component: AgendaSlide },
  { id: "m1-intro",      section: "Modul 1",   title: "Modul 1 — KI verstehen",               Component: ModuleIntroSlide },
  { id: "what-is-ai",    section: "Modul 1",   title: "Was ist KI?",                          Component: WhatIsAISlide },
  { id: "prog-vs-ml",    section: "Modul 1",   title: "Programmierung vs. ML",                Component: ProgrammingVsMLSlide },
  { id: "ml-dl-nn",      section: "Modul 1",   title: "ML · DL · Neuronale Netze",            Component: MLDLNNSlide },
  { id: "neural-net",    section: "Modul 1",   title: "So lernt ein neuronales Netz",         Component: NeuralNetworkSlide },
  { id: "llm",           section: "Modul 1",   title: "Was ist ein LLM?",                     Component: LLMSlide },
  { id: "how-learn",     section: "Modul 1",   title: "Wie lernt eine Maschine?",             Component: HowMachinesLearnSlide },
  { id: "why-learning",  section: "Modul 1",   title: "Warum reden wir vom Lernen?",          Component: WhyLearningSlide },
  { id: "why-data",      section: "Modul 1",   title: "Warum braucht KI Daten?",              Component: WhyDataSlide },
  { id: "where-data",    section: "Modul 1",   title: "Woher kommen die Daten?",              Component: WhereDataSlide },
  { id: "data-matters",  section: "Modul 1",   title: "Daten = Persönlichkeit",               Component: DataMattersSlide },
  { id: "llm-kids", section: "Modul 1", title: "Wie liest ein LLM?", Component: LLMTokensKidsSlide },
  { id: "llm-training", section: "Modul 1", title: "Die 3 Schulstufen eines LLM", Component: LLMTrainingKidsSlide },
  { id: "llm-internals", section: "Modul 1",   title: "Unter der Haube eines LLM",            Component: LLMInternalsSlide },
  { id: "reasoning", section: "Modul 1", title: "Was ist Reasoning?", Component: ReasoningKidsSlide },
  { id: "answer-journey", section: "Modul 1", title: "Die Reise einer Antwort", Component: AnswerJourneySlide },
  { id: "ai-daily",      section: "Modul 1",   title: "KI im Alltag",                         Component: AIInDailyLifeSlide },
  { id: "m1-outcome",    section: "Modul 1",   title: "Ergebnis Modul 1",                     Component: Module1OutcomeSlide },
  { id: "m2-intro",      section: "Modul 2",   title: "Modul 2 — KI-Tools vergleichen",       Component: Module2IntroSlide },
  { id: "tool-landscape",section: "Modul 2",   title: "Elf KI-Tools im Überblick",            Component: ToolLandscapeSlide },
  { id: "app-vs-model", section: "Modul 2", title: "Chat-App oder Sprachmodell?", Component: AppVsModelSlide },
  { id: "why-variants", section: "Modul 2", title: "Warum mehrere Modellvarianten?", Component: WhyVariantsSlide },
  { id: "chatgpt",        section: "Modul 2",  title: "ChatGPT",                              Component: ChatGPTSlide },
  { id: "chatgpt-deep",   section: "Modul 2",  title: "ChatGPT — Deep Dive",                  Component: ChatGPTDeepSlide },
  { id: "copilot",        section: "Modul 2",  title: "Microsoft Copilot",                    Component: CopilotSlide },
  { id: "copilot-deep",   section: "Modul 2",  title: "Copilot — Deep Dive",                  Component: CopilotDeepSlide },
  { id: "claude",         section: "Modul 2",  title: "Claude",                               Component: ClaudeSlide },
  { id: "claude-deep",    section: "Modul 2",  title: "Claude — Deep Dive",                   Component: ClaudeDeepSlide },
  { id: "claude-variants", section: "Modul 2", title: "Haiku · Sonnet · Opus", Component: ClaudeVariantsSlide },
  { id: "variant-training", section: "Modul 2", title: "Wie Modellvarianten trainiert werden", Component: ModelTrainingVariantsSlide },
  { id: "model-choice", section: "Modul 2", title: "Übung · Welches Modell wählen?", Component: ModelChoiceSlide },
  { id: "gemini",         section: "Modul 2",  title: "Gemini",                               Component: GeminiSlide },
  { id: "gemini-deep",    section: "Modul 2",  title: "Gemini — Deep Dive",                   Component: GeminiDeepSlide },
  { id: "perplexity",     section: "Modul 2",  title: "Perplexity",                           Component: PerplexitySlide },
  { id: "perplexity-deep",section: "Modul 2",  title: "Perplexity — Deep Dive",               Component: PerplexityDeepSlide },
  { id: "deepseek", section: "Modul 2", title: "DeepSeek", Component: DeepSeekSlide },
  { id: "mistral", section: "Modul 2", title: "Mistral · Le Chat", Component: MistralSlide },
  { id: "meta-ai", section: "Modul 2", title: "Meta AI · Llama", Component: MetaAISlide },
  { id: "qwen", section: "Modul 2", title: "Qwen Chat", Component: QwenSlide },
  { id: "grok", section: "Modul 2", title: "Grok", Component: GrokSlide },
  { id: "kimi", section: "Modul 2", title: "Kimi", Component: KimiSlide },
  { id: "model-control", section: "Modul 2", title: "Wer beeinflusst die Antwort?", Component: ModelControlSlide },
  { id: "convincing-errors", section: "Modul 2", title: "Überzeugend heißt nicht richtig", Component: ConvincingErrorsSlide },
  { id: "chatgpt-reality-test", section: "Modul 2", title: "ChatGPT · Wissen oder Erfindung?", Component: ChatGPTRealityTestSlide },
  { id: "citation-reality-test", section: "Modul 2", title: "Sind diese Quellen überhaupt echt?", Component: CitationRealityTestSlide },
  { id: "deepseek-reality-test", section: "Modul 2", title: "DeepSeek · Wo endet die Antwort?", Component: DeepSeekRealityTestSlide },
  { id: "model-test-protocol", section: "Modul 2", title: "Ein fairer Test statt Vorurteil", Component: ModelTestProtocolSlide },
  { id: "compare",       section: "Modul 2",   title: "Vergleichsmatrix",                     Component: ComparisonMatrixSlide },
  { id: "which-when",    section: "Modul 2",   title: "Welches Tool wann?",                   Component: WhichWhenSlide },
  { id: "llm-vs-agent", section: "Modul 2", title: "LLM oder Agent?", Component: LLMVsAgentSlide },
  { id: "why-agents", section: "Modul 2", title: "Warum entstanden Agenten?", Component: WhyAgentsSlide },
  { id: "agent-loop", section: "Modul 2", title: "So arbeitet ein Agent", Component: AgentLoopSlide },
  { id: "general-agents", section: "Modul 2", title: "Manus & ChatGPT agent", Component: GeneralAgentsSlide },
  { id: "technical-agents", section: "Modul 2", title: "OpenClaw · Claude Code · Gemini CLI", Component: TechnicalAgentsSlide },
  { id: "agent-safety", section: "Modul 2", title: "Agenten sicher einsetzen", Component: AgentSafetySlide },
  { id: "m2-outcome",    section: "Modul 2",   title: "Ergebnis Modul 2",                     Component: Module2OutcomeSlide },
  { id: "m3-intro",      section: "Modul 3",   title: "Modul 3 — Workshop beginnt",           Component: Module3IntroSlide },
  { id: "prompt-formula",section: "Modul 3",   title: "Die 5 Bausteine",                      Component: PromptFormulaSlide },
  { id: "p-goal",        section: "Modul 3",   title: "01 · Ziel definieren",                 Component: PrincipleGoalSlide },
  { id: "p-role",        section: "Modul 3",   title: "02 · Rolle vergeben",                  Component: PrincipleRoleSlide },
  { id: "p-context",     section: "Modul 3",   title: "03 · Kontext liefern",                 Component: PrincipleContextSlide },
  { id: "p-format",      section: "Modul 3",   title: "04 · Format vorgeben",                 Component: PrincipleFormatSlide },
  { id: "p-iterate",     section: "Modul 3",   title: "05 · Ergebnisse verbessern",           Component: PrincipleIterateSlide },
  { id: "prompt-questions-examples", section: "Modul 3", title: "Prompt-Kniffe · Rückfragen & Beispiele", Component: PromptQuestionsExamplesSlide },
  { id: "prompt-source-boundaries", section: "Modul 3", title: "Prompt-Kniffe · Quellen & Grenzen", Component: PromptSourceBoundariesSlide },
  { id: "prompt-criteria-stages", section: "Modul 3", title: "Prompt-Kniffe · Kriterien & Etappen", Component: PromptCriteriaStagesSlide },
  { id: "different-ais", section: "Modul 3", title: "Warum antworten KIs unterschiedlich?", Component: DifferentAIsSlide },
  { id: "different-people", section: "Modul 3", title: "Gleiches Modell – andere Person?", Component: DifferentPeopleSlide },
  { id: "same-prompt-variation", section: "Modul 3", title: "Auch bei dir kann die Antwort variieren", Component: SamePromptVariationSlide },
  { id: "answer-differences-experiment", section: "Modul 3", title: "Testet es selbst – aber fair", Component: AnswerDifferencesExperimentSlide },
  { id: "prompt-lab", section: "Modul 3", title: "Übung · Prompt-Labor", Component: PromptLabSlide },
  { id: "prompt-repair", section: "Modul 3", title: "Übung · Prompt-Werkstatt", Component: PromptRepairSlide },
  { id: "power-phrases", section: "Modul 3", title: "Tipps · 8 starke Sätze", Component: PowerPhrasesSlide },
  { id: "ex-bewerbung",  section: "Modul 3",   title: "Übung 1 · Bewerbung",                  Component: ExerciseBewerbungSlide },
  { id: "ex-techbrief",  section: "Modul 3",   title: "Übung 2 · Technischer Brief",          Component: ExerciseTechBriefSlide },
  { id: "ex-recherche",  section: "Modul 3",   title: "Übung 3 · Recherche",                  Component: ExerciseRechercheSlide },
  { id: "battle-intro",  section: "Modul 3",   title: "Battle · 1 Aufgabe, 5 Tools",          Component: BattleIntroSlide },
  { id: "battle-result", section: "Modul 3",   title: "Battle · Wer gewinnt wann?",           Component: BattleResultSlide },
  { id: "m3-outcome",    section: "Modul 3",   title: "Ergebnis Modul 3",                     Component: Module3OutcomeSlide },
  { id: "m4-intro",      section: "Modul 4",   title: "Modul 4 — KI für Schule & Studium",    Component: Module4IntroSlide },
  { id: "superkraefte",  section: "Modul 4",   title: "Die 4 Lern-Superkräfte",               Component: SuperkraefteSlide },
  { id: "ex-lernhilfe",  section: "Modul 4",   title: "Superkraft 1 · Lernkarten & Audio",    Component: ExerciseLernhilfeSlide },
  { id: "ex-quiz",       section: "Modul 4",   title: "Superkraft 2 · Quiz generieren",       Component: ExerciseQuizSlide },
  { id: "ex-lernplan",   section: "Modul 4",   title: "Superkraft 3 · Lernplan",              Component: ExerciseLernplanSlide },
  { id: "study-methods", section: "Modul 4", title: "Praxis · Lernmethoden mit KI", Component: StudyMethodsSlide },
  { id: "help-vs-cheat", section: "Modul 4", title: "Übung · Lernen statt Abschreiben", Component: HelpVsCheatSlide },
  { id: "study-hacks", section: "Modul 4", title: "Tipps · 6 Lern-Hacks", Component: StudyHacksSlide },
  { id: "theta-deep",    section: "Modul 4",   title: "Superkraft 4 · Theta · Formeln",       Component: ThetaDeepSlide },
  { id: "ex-referat",    section: "Modul 4",   title: "Praxis · Referat & Präsentation",      Component: ExerciseReferatSlide },
  { id: "lovable-deep",  section: "Modul 4",   title: "Praxis · Eigene Lern-App",             Component: LovableDeepSlide },
  { id: "base44-deep",   section: "Modul 4",   title: "Praxis · Interaktive VA-Präsi",        Component: Base44DeepSlide },
  { id: "ex-handson",    section: "Modul 4",   title: "Hands-On · Lernpaket bauen",           Component: ExerciseHandsOnSlide },
  { id: "m4-outcome",    section: "Modul 4",   title: "Ergebnis Modul 4",                     Component: Module4OutcomeSlide },
  { id: "m5-intro",      section: "Modul 5",   title: "Modul 5 — Datenschutz & Verantwortung", Component: Module5IntroSlide },
  { id: "why-gdpr",      section: "Modul 5",   title: "Warum Datenschutz wichtig ist",        Component: WhyGdprSlide },
  { id: "dsgvo",         section: "Modul 5",   title: "DSGVO & deine Daten",                  Component: DSGVOSlide },
  { id: "sensitive-data", section: "Modul 5",  title: "Spiel: Wie sensibel ist das?",         Component: SensitiveDataSlide },
  { id: "gdpr-articles", section: "Modul 5",   title: "5 wichtige DSGVO-Artikel",             Component: GdprArticlesSlide },
  { id: "privacy-scenarios", section: "Modul 5", title: "OK oder riskant? Situationen",       Component: PrivacyScenariosSlide },
  { id: "urheberrecht",  section: "Modul 5",   title: "Urheberrecht im KI-Zeitalter",         Component: UrheberrechtSlide },
  { id: "eu-ai-act",     section: "Modul 5",   title: "EU AI Act · 4 Risiko-Klassen",         Component: EUAIActSlide },
  { id: "ai-act-art4",   section: "Modul 5",   title: "AI Act Artikel 4 · KI-Kompetenz",      Component: AIActArticle4Slide },
  { id: "halluzinationen", section: "Modul 5", title: "KI halluziniert · erkennen",           Component: HalluzinationenSlide },
  { id: "missbrauch",    section: "Modul 5",   title: "Reale Missbrauchsfälle",               Component: MissbrauchSlide },
  { id: "sicher-alltag", section: "Modul 5",   title: "6 Regeln für den Alltag",              Component: SicherAlltagSlide },
  { id: "m5-outcome",    section: "Modul 5",   title: "Ergebnis Modul 5",                     Component: Module5OutcomeSlide },
  { id: "replace-human", section: "Ausblick",  title: "Ersetzt KI den Menschen?",             Component: ReplaceHumanSlide },
  { id: "energy",        section: "Ausblick",  title: "Energie · Mensch vs. KI",              Component: EnergySlide },
  { id: "online-quiz",   section: "Ausblick",  title: "Online-Quiz",                         Component: OnlineQuizSlide },
  { id: "thanks",        section: "Ausblick",  title: "Danke",                                Component: ThanksSlide },
];
