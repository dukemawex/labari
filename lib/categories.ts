import { CATEGORIES, type Category } from "@/types/news";

const slugMap: Record<Category, string> = {
  Siyasa: "siyasa",
  Kasuwanci: "kasuwanci",
  Lafiya: "lafiya",
  Ilimi: "ilimi",
  Wasanni: "wasanni",
  Duniya: "duniya",
  Arewa: "arewa",
};

const reverseMap = Object.fromEntries(
  Object.entries(slugMap).map(([key, value]) => [value, key]),
) as Record<string, Category>;

export function categoryToSlug(category: Category): string {
  return slugMap[category];
}

export function slugToCategory(slug: string): Category | null {
  return reverseMap[slug] ?? null;
}

export function isValidCategory(value: string): value is Category {
  return CATEGORIES.includes(value as Category);
}
