import { site } from "../../../lib/site.ts";
import { ArticleList } from "../components/article-list.tsx";
import { BookList } from "../components/book-list.tsx";
import { Section } from "../components/section.tsx";
import { Layout } from "../layout.tsx";
import { articles } from "./articles/registry.ts";
import { books } from "./books/registry.ts";

export function HomePage() {
  return (
    <Layout path="/">
      <div class="home-page">
        <div class="intro">
          <h1>{site.name}</h1>
          <p>{site.description}</p>
          <p>
            ChatGPTやClaudeなど、普段使っているAIを使ってソフトウェア開発を学習する方法を提供します。
          </p>
        </div>

        {books.length !== 0 && (
          <Section title="Books">
            <BookList books={books} />
          </Section>
        )}

        {articles.length !== 0 && (
          <Section title="Articles">
            <ArticleList articles={articles} />
          </Section>
        )}
      </div>
    </Layout>
  );
}
