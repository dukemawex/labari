import { getCachedTranslation, setCachedTranslation } from "@/lib/cache";
import { callOpenRouter } from "@/lib/openrouter";
import { inferCategoryLabel } from "@/lib/rssFeeds";
import type { TranslationPayload } from "@/types/news";

function parseJson<T>(value: string | null): T | null {
  if (!value) return null;
  try {
    return JSON.parse(value) as T;
  } catch {
    const match = value.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]) as T;
    } catch {
      return null;
    }
  }
}

function estimateReadLabel(summary: string) {
  const words = summary.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `Karatu: kimanin minti ${mins}`;
}

export async function translateEnglishSnippetToHausa(input: {
  headline: string;
  summary: string;
}): Promise<TranslationPayload> {
  const cacheKey = `en-ha:${input.headline}::${input.summary}`;
  const cached = await getCachedTranslation(cacheKey);
  const parsed = parseJson<TranslationPayload>(cached);
  if (parsed?.headline && parsed.summary) {
    return parsed;
  }

  const content = await callOpenRouter(
    [
      {
        role: "system",
        content:
          "You are a Nigerian newsroom translator for Hausa/Fulani readers in Northern Nigeria. Translate and localize naturally for Northern Nigerian audience while preserving facts and proper nouns. Return JSON only.",
      },
      {
        role: "user",
        content: `Translate headline and summary from English to Hausa. Also generate Hausa metadata for categoryLabelHa and readingTimeLabelHa.\n\nHeadline: ${input.headline}\nSummary: ${input.summary}\n\nJSON schema: {\"headline\":string,\"summary\":string,\"categoryLabelHa\":string,\"readingTimeLabelHa\":string}`,
      },
    ],
    { responseFormat: "json_object", maxTokens: 420, temperature: 0.2 },
  );

  const translated = parseJson<Partial<TranslationPayload>>(content);

  const fallback: TranslationPayload = {
    headline: input.headline,
    summary: input.summary,
    categoryLabelHa: inferCategoryLabel(`${input.headline} ${input.summary}`),
    readingTimeLabelHa: estimateReadLabel(input.summary),
  };

  const normalized: TranslationPayload = {
    headline: translated?.headline?.trim() || fallback.headline,
    summary: translated?.summary?.trim() || fallback.summary,
    categoryLabelHa: translated?.categoryLabelHa?.trim() || fallback.categoryLabelHa,
    readingTimeLabelHa: translated?.readingTimeLabelHa?.trim() || fallback.readingTimeLabelHa,
  };

  await setCachedTranslation(cacheKey, JSON.stringify(normalized));
  return normalized;
}

export async function translateHausaSnippetToEnglish(input: {
  headline: string;
  summary: string;
}): Promise<{ headline: string; summary: string }> {
  const cacheKey = `ha-en:${input.headline}::${input.summary}`;
  const cached = await getCachedTranslation(cacheKey);
  const parsed = parseJson<{ headline: string; summary: string }>(cached);
  if (parsed?.headline && parsed.summary) {
    return parsed;
  }

  const content = await callOpenRouter(
    [
      {
        role: "system",
        content:
          "You are a precise Hausa-English translator in a newsroom. Preserve facts and names. Return JSON only.",
      },
      {
        role: "user",
        content: `Translate the Hausa headline and summary to natural English.\n\nHeadline: ${input.headline}\nSummary: ${input.summary}\n\nJSON schema: {\"headline\":string,\"summary\":string}`,
      },
    ],
    { responseFormat: "json_object", maxTokens: 320, temperature: 0.2 },
  );

  const translated = parseJson<{ headline?: string; summary?: string }>(content);
  const normalized = {
    headline: translated?.headline?.trim() || input.headline,
    summary: translated?.summary?.trim() || input.summary,
  };

  await setCachedTranslation(cacheKey, JSON.stringify(normalized));
  return normalized;
}
