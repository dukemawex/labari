const memoryCache = new Map<string, string>();

function toKey(input: string): string {
  return Buffer.from(input).toString("base64").slice(0, 120);
}

async function getFromKv(key: string): Promise<string | null> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;

  try {
    const response = await fetch(`${url}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: "Bearer " + token },
      cache: "no-store",
    });

    if (!response.ok) return null;
    const payload = (await response.json()) as { result?: string | null };
    return typeof payload.result === "string" ? payload.result : null;
  } catch {
    return null;
  }
}

async function setInKv(key: string, value: string) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return;

  try {
    await fetch(`${url}/set/${encodeURIComponent(key)}/${encodeURIComponent(value)}`, {
      method: "POST",
      headers: { Authorization: "Bearer " + token },
      cache: "no-store",
    });
  } catch {
    // ignore KV failures gracefully
  }
}

export async function getCachedTranslation(text: string): Promise<string | null> {
  const key = toKey(text);
  const local = memoryCache.get(key);
  if (local) return local;

  const kvValue = await getFromKv(key);
  if (kvValue) {
    memoryCache.set(key, kvValue);
    return kvValue;
  }

  return null;
}

export async function setCachedTranslation(text: string, translatedText: string): Promise<void> {
  const key = toKey(text);
  memoryCache.set(key, translatedText);
  await setInKv(key, translatedText);
}
