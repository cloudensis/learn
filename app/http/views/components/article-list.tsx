import type { Article } from "../../../lib/article.ts";

type ArticleListProps = {
  articles: Article[];
};

export function ArticleList({ articles }: ArticleListProps) {
  return (
    <ul class="article-list">
      {articles.map((article) => (
        <li key={article.slug}>
          <a href={`/articles/${article.slug}`}>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
