import { env } from "cloudflare:workers";
import { describe, expect, it } from "vite-plus/test";
import app from "./app.ts";

const request = (path: string, init?: RequestInit) => app.request(path, init, env);

describe("app", () => {
  it("トップページに本と記事の一覧を表示する", async () => {
    const res = await request("/");
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('href="/books/first-steps"');
    expect(html).toContain('href="/articles/cloudflare-drop"');
  });

  it("noindex の記事は一覧に出さず、ページは noindex で返す", async () => {
    expect(await (await request("/")).text()).not.toContain("/articles/workshop-gemini-canvas");
    const res = await request("/articles/workshop-gemini-canvas");
    expect(res.status).toBe(200);
    expect(await res.text()).toContain('<meta name="robots" content="noindex, nofollow"/>');
  });

  it("本の目次と章を表示する", async () => {
    const book = await request("/books/first-steps");
    expect(await book.text()).toContain('href="/books/first-steps/01-how-to-use-this-book"');
    const chapter = await request("/books/first-steps/01-how-to-use-this-book");
    expect(chapter.status).toBe(200);
    expect(await chapter.text()).toContain(
      '<link rel="canonical" href="https://learn.cloudensis.com/books/first-steps/01-how-to-use-this-book"/>',
    );
  });

  it("存在しないページは 404 のエラーページ", async () => {
    for (const path of ["/no/such/page", "/articles/none", "/books/first-steps/none"]) {
      const res = await request(path);
      expect(res.status).toBe(404);
      expect(await res.text()).toContain("ページが見つかりません");
    }
  });

  it("末尾のスラッシュはリダイレクトする", async () => {
    const res = await request("/books/first-steps/");
    expect(res.status).toBe(301);
    expect(new URL(res.headers.get("Location") ?? "", "http://localhost").pathname).toBe(
      "/books/first-steps",
    );
  });

  it("同じ IP からのリクエストが多すぎると 429 を返す", async () => {
    const headers = { "CF-Connecting-IP": "203.0.113.1" };
    for (let i = 0; i < 60; i++) {
      expect((await request("/", { headers })).status).toBe(200);
    }
    const res = await request("/", { headers });
    expect(res.status).toBe(429);

    const other = await request("/", { headers: { "CF-Connecting-IP": "203.0.113.2" } });
    expect(other.status).toBe(200);
  });
});
