import { HTTPException } from "hono/http-exception";
import { defineHandler } from "../../factory.ts";
import { chapterPage } from "../../views/pages/books/registry.ts";

export const chapterHandler = defineHandler((c) => {
  const Page = chapterPage(c.req.param("book") ?? "", c.req.param("chapter") ?? "");
  if (!Page) throw new HTTPException(404);
  return <Page />;
});
