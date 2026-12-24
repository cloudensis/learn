import type { Book } from "../../../lib/book.ts";

type BookListProps = {
  books: Book[];
};

export function BookList({ books }: BookListProps) {
  return (
    <ul class="book-list">
      {books.map((book) => (
        <li key={book.slug}>
          <a href={`/books/${book.slug}`}>
            <div class="cover">
              <div class="frame">
                <h3>{book.title}</h3>
              </div>
            </div>
            <p>全{book.chapters.length}章</p>
            <p>{book.description}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
