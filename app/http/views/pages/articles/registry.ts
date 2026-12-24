import type { FC } from "hono/jsx";
import type { Article } from "../../../../lib/article.ts";

const metaModules = import.meta.glob<{ default: Article }>("./*/meta.ts", { eager: true });
const pageModules = import.meta.glob<{ Page: FC }>("./*/page.tsx", { eager: true });

/** 記事フォルダに meta.ts と page.tsx を置くと追加される。公開日の新しい順 */
export const allArticles: Article[] = Object.values(metaModules)
  .map((module) => module.default)
  .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

/** ホームなどの一覧に出す記事。noindex の記事は出さない */
export const articles = allArticles.filter((article) => !article.noindex);

export const articlePage = (slug: string) => pageModules[`./${slug}/page.tsx`]?.Page;
