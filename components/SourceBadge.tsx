import type { NewsArticle } from "@/types/news";

export function SourceBadge({ article }: { article: NewsArticle }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="rounded-full border border-[#0A4A2E]/30 bg-white px-2 py-1 font-semibold text-[#0A4A2E]">
        {article.source}
      </span>
      {article.aiTranslated ? (
        <span className="rounded-full bg-[#D4A017]/20 px-2 py-1 font-semibold text-[#0A4A2E]">
          Fassara ta AI
        </span>
      ) : null}
    </div>
  );
}
