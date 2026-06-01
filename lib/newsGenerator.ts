import { CATEGORIES, type Category, type NewsArticle, type NewsResponse } from "@/types/news";
import { callOpenRouter } from "@/lib/openrouter";

const SYSTEM_PROMPT =
  "Kai kwararren dan jarida ne mai rubuta labarai na gaskiya ga al'ummar Arewa. Ka dawo da ingantaccen JSON kawai.";

const DEFAULT_IMAGE_PROMPT =
  "Editorial photograph of Northern Nigeria news scene, realistic newsroom style";

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

function parseJson<T>(content: string): T | null {
  try {
    return JSON.parse(content) as T;
  } catch {
    const match = content.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]) as T;
    } catch {
      return null;
    }
  }
}

function fallbackArticle(category: Category, index: number): NewsArticle {
  const headline = `${category}: Sabon Rahoto Na Musamman ${index + 1}`;
  const body = [
    "Hukumomi da jama'a sun tattauna sabon ci gaban da ya shafi rayuwar yau da kullum a Arewacin Najeriya.",
    "Masana sun bayyana cewa hadin kai tsakanin gwamnati, kungiyoyi, da al'umma na da muhimmanci wajen tabbatar da dorewar wannan ci gaba.",
    "Masu ruwa da tsaki sun ce za a ci gaba da bibiyar lamarin domin ganin an samu sakamako mai amfani ga jama'a.",
  ].join("\n\n");

  return {
    id: `${Date.now()}-${category}-${index}`,
    slug: slugify(headline),
    headline,
    summary: "Rahoton ya nuna sabbin matakai da tasirin su ga jama'a a yankin Arewa.",
    body,
    category,
    timestamp: new Date().toISOString(),
    imagePrompt: `${DEFAULT_IMAGE_PROMPT}, ${category}`,
  };
}

function normalizeArticles(candidate: Partial<NewsArticle>[]): NewsArticle[] {
  return candidate
    .filter((item): item is Partial<NewsArticle> & { headline: string; body: string } =>
      Boolean(item.headline && item.body),
    )
    .map((item, index) => {
      const category = CATEGORIES.includes(item.category as Category)
        ? (item.category as Category)
        : CATEGORIES[index % CATEGORIES.length];

      const headline = item.headline!.trim();
      return {
        id: item.id?.toString() ?? `${Date.now()}-${index}`,
        slug: item.slug?.trim() || slugify(headline),
        headline,
        summary: item.summary?.trim() || "Bayanin labarin bai cika ba.",
        body: item.body!.trim(),
        category,
        timestamp: item.timestamp || new Date().toISOString(),
        imagePrompt: item.imagePrompt?.trim() || `${DEFAULT_IMAGE_PROMPT}, ${category}`,
      };
    });
}

export async function generateNewsBatch(count = 10): Promise<NewsArticle[]> {
  const prompt = `Generate ${count} realistic Nigerian news articles in fluent Hausa language. Categories must include: ${CATEGORIES.join(", ")}.
Each article must include: headline, summary, body (3-5 paragraphs), category, timestamp (ISO), imagePrompt.
Write as a professional journalist for Northern Nigerian audience.
Return JSON only in shape: {"articles": [{...}]}.`;

  try {
    const content = await callOpenRouter(prompt, SYSTEM_PROMPT);
    const parsed = parseJson<NewsResponse>(content);
    const articles = normalizeArticles(parsed?.articles ?? []);
    if (articles.length >= 8) return articles.slice(0, 12);
  } catch {
    // graceful fallback below
  }

  return Array.from({ length: Math.max(8, Math.min(count, 12)) }, (_, i) =>
    fallbackArticle(CATEGORIES[i % CATEGORIES.length], i),
  );
}

export async function generateBreakingNews(): Promise<NewsArticle> {
  const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  const prompt = `Generate a realistic Nigerian breaking-news article in fluent Hausa language.
Topic: ${category}. Include headline, 3-paragraph body, and a 1-sentence summary.
Return JSON only with keys: headline, summary, body, category, timestamp, imagePrompt.`;

  try {
    const content = await callOpenRouter(prompt, SYSTEM_PROMPT);
    const parsed = parseJson<Partial<NewsArticle>>(content);
    const normalized = normalizeArticles([
      {
        ...parsed,
        category,
      },
    ]);
    if (normalized[0]) return normalized[0];
  } catch {
    // fallback below
  }

  return fallbackArticle(category, 0);
}
