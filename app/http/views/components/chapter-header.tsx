import { type Book, type BookChapter, chapterLabel } from "../../../lib/book.ts";

type ChapterHeaderProps = {
  book: Book;
  chapter: BookChapter;
};

/** 章の冒頭に置く、ゴールと成果物を示す見出し。 */
export function ChapterHeader({ book, chapter }: ChapterHeaderProps) {
  return (
    <header class="chapter-header">
      <p class="book">
        <a href={`/books/${book.slug}`}>{book.title}</a>
      </p>
      <h1>
        {chapterLabel(chapter)} {chapter.title}
      </h1>
      <dl>
        <div>
          <dt>ゴール</dt>
          <dd>{chapter.goal}</dd>
        </div>
        <div>
          <dt>手に入るもの</dt>
          <dd>{chapter.deliverable}</dd>
        </div>
        <div>
          <dt>目安の時間</dt>
          <dd>{chapter.estimatedMinutes}分</dd>
        </div>
      </dl>
    </header>
  );
}
