const OPENROUTER_BASE = "https://openrouter.ai/api/v1";

const FREE_MODELS = [
  "mistralai/mistral-7b-instruct:free",
  "nousresearch/nous-capybara-7b:free",
  "openchat/openchat-7b:free",
] as const;

type ChatMessage = { role: "system" | "user"; content: string };

function extractContent(payload: unknown): string {
  if (!payload || typeof payload !== "object") return "";
  const root = payload as { choices?: Array<{ message?: { content?: string } }> };
  return root.choices?.[0]?.message?.content?.trim() ?? "";
}

export async function callOpenRouter(
  prompt: string,
  systemPrompt: string,
  model = FREE_MODELS[0],
): Promise<string> {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY is missing");
  }

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    { role: "user", content: prompt },
  ];

  const authHeader = ["Bearer", process.env.OPENROUTER_API_KEY].join(" ");

  const response = await fetch(`${OPENROUTER_BASE}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: authHeader,
      "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL ?? "https://labari.vercel.app",
      "X-Title": process.env.NEXT_PUBLIC_SITE_NAME ?? "Labari News",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      messages,
      response_format: { type: "json_object" },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`OpenRouter failed: ${response.status}`);
  }

  const json = (await response.json()) as unknown;
  return extractContent(json);
}
