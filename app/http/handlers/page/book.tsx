import { HTTPException } from "hono/http-exception";
import { defineHandler } from "../../factory.ts";
import { bookPage } from "../../views/pages/books/registry.ts";

export const bookHandler = defineHandler((c) => {
  const Page = bookPage(c.req.param("book") ?? "");
  if (!Page) throw new HTTPException(404);
  return <Page />;
});
