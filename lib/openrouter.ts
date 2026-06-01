const OPENROUTER_BASE = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_MODEL = "mistralai/mistral-7b-instruct:free";

type Role = "system" | "user";

export interface OpenRouterMessage {
  role: Role;
  content: string;
}

interface OpenRouterOptions {
  temperature?: number;
  maxTokens?: number;
  responseFormat?: "json_object" | "text";
}

export async function callOpenRouter(
  messages: OpenRouterMessage[],
  options: OpenRouterOptions = {},
): Promise<string | null> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return null;

  try {
    const response = await fetch(OPENROUTER_BASE, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "https://labari.vercel.app",
        "X-Title": process.env.NEXT_PUBLIC_SITE_NAME ?? "Labari",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        messages,
        temperature: options.temperature ?? 0.3,
        max_tokens: options.maxTokens ?? 550,
        ...(options.responseFormat === "json_object"
          ? { response_format: { type: "json_object" } }
          : {}),
      }),
      cache: "no-store",
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    return payload.choices?.[0]?.message?.content?.trim() ?? null;
  } catch {
    return null;
  }
}
