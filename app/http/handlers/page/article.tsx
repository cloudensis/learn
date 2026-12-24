import { HTTPException } from "hono/http-exception";
import { defineHandler } from "../../factory.ts";
import { articlePage } from "../../views/pages/articles/registry.ts";

export const articleHandler = defineHandler((c) => {
  const Page = articlePage(c.req.param("slug") ?? "");
  if (!Page) throw new HTTPException(404);
  return <Page />;
});
