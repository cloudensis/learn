import { type Book, type BookChapter, chapterLabel } from "../../../lib/book.ts";
import { HomeLink } from "./home-link.tsx";

type ChapterNavProps = {
  book: Book;
  chapter: BookChapter;
};

/** 章の本文下に置く、前後の章・目次・ホームへのリンク。 */
export function ChapterNav({ book, chapter }: ChapterNavProps) {
  const index = book.chapters.findIndex((item) => item.slug === chapter.slug);
  const previous = index > 0 ? book.chapters[index - 1] : undefined;
  const next =
    index !== -1 && index + 1 < book.chapters.length ? book.chapters[index + 1] : undefined;

  return (
    <nav class="chapter-nav">
      {(previous || next) && (
        <div class="pager">
          {previous && (
            <a href={`/books/${book.slug}/${previous.slug}`} class="previous">
              ← {chapterLabel(previous)} {previous.title}
            </a>
          )}
          {next && (
            <a href={`/books/${book.slug}/${next.slug}`} class="next">
              {chapterLabel(next)} {next.title} →
            </a>
          )}
        </div>
      )}
      <p class="toc">
        <a href={`/books/${book.slug}`}>目次へ戻る</a>
      </p>
      <HomeLink />
    </nav>
  );
}
