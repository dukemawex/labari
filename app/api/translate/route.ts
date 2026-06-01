import { NextRequest, NextResponse } from "next/server";
import { translateHausaSnippetToEnglish } from "@/lib/translator";

interface TranslateRequest {
  headline: string;
  summary: string;
}

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<TranslateRequest>;

    if (!body.headline || !body.summary) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const translated = await translateHausaSnippetToEnglish({
      headline: body.headline,
      summary: body.summary,
    });

    return NextResponse.json(translated);
  } catch {
    return NextResponse.json({ error: "Translation failed" }, { status: 500 });
  }
}
