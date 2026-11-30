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
import { blendedRate } from "./blended-rate";
import { doubleTime } from "./double-time";
import { ptoAccrual } from "./pto-accrual";
import { spreadOfHours } from "./spread-of-hours";
import { eightAndEightyRule } from "./8-and-80-rule";
import { hsaContributionLimits2026 } from "./hsa-contribution-limits-2026";
import { regularRateOfPay } from "./regular-rate-of-pay";
import { supplementalWages } from "./supplemental-wages";
import { socialSecurityWageBase2026 } from "./social-security-wage-base-2026";
import { grossPayVsNetPay } from "./gross-pay-vs-net-pay";
import { overtimeThreshold } from "./overtime-threshold";
import { four01kContributionLimits2026 } from "./401k-contribution-limits-2026";
import { takeHomePay } from "./take-home-pay";

export const GLOSSARY_ENTRIES: Glossary[] = [token, contextWindow, systemPrompt, llmsTxt, embedding, fineTuning, vectorDatabase, utc, unixTime, blendedRate, doubleTime, ptoAccrual, spreadOfHours, eightAndEightyRule, hsaContributionLimits2026, regularRateOfPay, supplementalWages, socialSecurityWageBase2026, grossPayVsNetPay, overtimeThreshold, four01kContributionLimits2026, takeHomePay];

export function getGlossaryEntryBySlug(slug: string): Glossary | undefined {
  return GLOSSARY_ENTRIES.find((g) => g.slug === slug);
}
