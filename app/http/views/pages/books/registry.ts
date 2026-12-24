import type { FC } from "hono/jsx";
import type { Book } from "../../../../lib/book.ts";

const metaModules = import.meta.glob<{ default: Book }>("./*/meta.ts", { eager: true });
const pageModules = import.meta.glob<{ Page: FC }>(["./*/page.tsx", "./*/*/page.tsx"], {
  eager: true,
});

/** 本のフォルダに meta.ts と page.tsx を置くと追加される。公開日の新しい順 */
export const books: Book[] = Object.values(metaModules)
  .map((module) => module.default)
  .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

export const bookPage = (book: string) => pageModules[`./${book}/page.tsx`]?.Page;

export const chapterPage = (book: string, chapter: string) =>
  pageModules[`./${book}/${chapter}/page.tsx`]?.Page;
