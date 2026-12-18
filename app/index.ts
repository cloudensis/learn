import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { ssgParams } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { articleHandler } from "./handlers/articles.tsx";
import { bookHandler, chapterHandler } from "./handlers/books.tsx";
import { errorHandler } from "./handlers/errors.tsx";
import { homeHandler } from "./handlers/home.tsx";
import { allArticles } from "./views/pages/articles/registry.ts";
import { books } from "./views/pages/books/registry.ts";

const app = new Hono<AppEnv>();

// CodeBlock のコピーボタンとハイライトがインラインの onclick・style を使うため、CSP は付けない
app.use(secureHeaders());
app.use(csrf());
app.use(async (c, next) => {
  const ip = c.req.header("CF-Connecting-IP");
  if (ip) {
    const { success } = await c.env.RATE_LIMITER.limit({ key: ip });
    if (!success) {
      throw new HTTPException(429);
    }
  }
  await next();
});
app.use(trimTrailingSlash({ alwaysRedirect: true }));

app.get("/", homeHandler);
app.get(
  "/articles/:slug",
  ssgParams(() => allArticles.map(({ slug }) => ({ slug }))),
  articleHandler,
);
app.get(
  "/books/:book",
  ssgParams(() => books.map(({ slug }) => ({ book: slug }))),
  bookHandler,
);
app.get(
  "/books/:book/:chapter",
  ssgParams(() =>
    books.flatMap((book) => book.chapters.map(({ slug }) => ({ book: book.slug, chapter: slug }))),
  ),
  chapterHandler,
);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
