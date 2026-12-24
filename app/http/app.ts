import { Hono } from "hono";
import { csrf } from "hono/csrf";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { ssgParams } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { articleHandler } from "./handlers/page/article.tsx";
import { bookHandler } from "./handlers/page/book.tsx";
import { chapterHandler } from "./handlers/page/chapter.tsx";
import { errorHandler } from "./handlers/error-handler.tsx";
import { homeHandler } from "./handlers/page/home.tsx";
import { allArticles } from "./views/pages/articles/registry.ts";
import { books } from "./views/pages/books/registry.ts";
import { rateLimitMiddleware } from "./middleware/rate-limit.ts";

const app = new Hono<AppEnv>();

// CodeBlock のコピーボタンがインラインの onclick を使うため、CSP は付けない
app.use(secureHeaders());
app.use(csrf());
app.use(rateLimitMiddleware);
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
