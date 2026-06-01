import { callOpenRouter } from "@/lib/openrouter";
import type { NewsArticle, Translation } from "@/types/news";

const SYSTEM_PROMPT =
  "You are a professional Hausa-English newsroom translator. Preserve facts, tone, and names. Return JSON only.";

function parseTranslation(content: string): Translation | null {
  try {
    const parsed = JSON.parse(content) as Partial<Translation>;
    if (!parsed.headline || !parsed.summary || !parsed.body) return null;
    return {
      headline: parsed.headline,
      summary: parsed.summary,
      body: parsed.body,
    };
  } catch {
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      const parsed = JSON.parse(match[0]) as Partial<Translation>;
      if (!parsed.headline || !parsed.summary || !parsed.body) return null;
      return {
        headline: parsed.headline,
        summary: parsed.summary,
        body: parsed.body,
      };
    } catch {
      return null;
    }
  }
}

export async function translateArticleToEnglish(article: NewsArticle): Promise<Translation> {
  const prompt = `Translate this Hausa news article to English. Keep meaning precise.
Return JSON only with keys: headline, summary, body.

Headline: ${article.headline}
Summary: ${article.summary}
Body: ${article.body}`;

  try {
    const content = await callOpenRouter(prompt, SYSTEM_PROMPT);
    const translation = parseTranslation(content);
    if (translation) return translation;
  } catch {
    // fallback below
  }

  return {
    headline: article.headline,
    summary: article.summary,
    body: article.body,
  };
}
