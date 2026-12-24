import { type Book, chapterLabel } from "../../../lib/book.ts";

type ChapterListProps = {
  book: Book;
};

export function ChapterList({ book }: ChapterListProps) {
  return (
    <ol class="chapter-list">
      {book.chapters.map((chapter) => (
        <li key={chapter.slug}>
          <a href={`/books/${book.slug}/${chapter.slug}`}>
            <h3>
              {chapterLabel(chapter)} {chapter.title}
            </h3>
            <p>{chapter.description}</p>
            <p>
              目安 {chapter.estimatedMinutes}分 ／ {chapter.deliverable}
            </p>
          </a>
        </li>
      ))}
    </ol>
  );
}
