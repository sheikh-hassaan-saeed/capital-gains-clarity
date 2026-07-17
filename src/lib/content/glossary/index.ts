import { Glossary } from "../types";
import { token } from "./token";
import { contextWindow } from "./context-window";
import { systemPrompt } from "./system-prompt";
import { llmsTxt } from "./llms-txt";
import { embedding } from "./embedding";
import { fineTuning } from "./fine-tuning";
import { vectorDatabase } from "./vector-database";
import { utc } from "./utc";
import { unixTime } from "./unix-time";

export const GLOSSARY_ENTRIES: Glossary[] = [token, contextWindow, systemPrompt, llmsTxt, embedding, fineTuning, vectorDatabase, utc, unixTime];

export function getGlossaryEntryBySlug(slug: string): Glossary | undefined {
  return GLOSSARY_ENTRIES.find((g) => g.slug === slug);
}
