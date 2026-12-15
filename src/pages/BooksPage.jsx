import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';

export default function BooksPage() {
  const { books, favourites, toggleFavourite, loading, error, reloadBooks } = useApp();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('all');
  const [sortBy, setSortBy] = useState('rating-desc');

  const debouncedSearch = useDebounce(search, 200);

  const genres = useMemo(() => {
    const unique = new Set(books.map((b) => b.genre).filter(Boolean));
    return ['all', ...Array.from(unique)];
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();

    const list = books.filter((book) => {
      const matchesGenre = genre === 'all' || book.genre === genre;
      const matchesQuery =
        !q ||
        book.title?.toLowerCase().includes(q) ||
        book.author?.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    });

    const sorted = [...list];
    if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    } else if (sortBy === 'year-desc') {
      sorted.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
    } else if (sortBy === 'title-asc') {
      sorted.sort((a, b) => String(a.title || '').localeCompare(String(b.title || '')));
    }
    return sorted;
  }, [books, debouncedSearch, genre, sortBy]);

  return (
    <section className="page-section" aria-labelledby="books-heading">
      <div className="section-header">
        <h1 id="books-heading">Кітаптар каталогы</h1>
        <span className="count-text">Табылды: {filteredBooks.length}</span>
      </div>

      <form className="filter-panel" onSubmit={(e) => e.preventDefault()} aria-label="Кітаптарды сүзгілеу">
        <div className="field-group">
          <label htmlFor="search-input">Іздеу</label>
          <input
            id="search-input"
            type="search"
            placeholder="Атауы немесе авторы..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="genre-select">Жанр</label>
          <select id="genre-select" value={genre} onChange={(e) => setGenre(e.target.value)}>
            {genres.map((item) => (
              <option key={item} value={item}>
                {item === 'all' ? 'Барлық жанр' : item}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="sort-select">Сұрыптау</label>
          <select id="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating-desc">Рейтинг (жоғарыдан төмен)</option>
            <option value="year-desc">Жылы (жаңасы алдымен)</option>
            <option value="title-asc">Атауы (А–Я)</option>
          </select>
        </div>
      </form>

      {loading && <p role="status">Кітаптар жүктелуде...</p>}

      {error && (
        <div role="alert" className="alert-box">
          <p>{error}</p>
          <button type="button" className="btn btn-secondary" onClick={reloadBooks}>
            Қайта жүктеу
          </button>
        </div>
      )}

      {!loading && filteredBooks.length === 0 ? (
        <div className="empty-box" role="status">
          <p>Сұраныс бойынша кітап табылмады.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setSearch('');
              setGenre('all');
            }}
          >
            Сүзгіні тазарту
          </button>
        </div>
      ) : (
        <div className="books-grid">
          {filteredBooks.map((book) => {
            const isFav = favourites.includes(String(book.id));
            return (
              <article key={book.id} className="book-card">
                <div className="card-top">
                  <span className="badge">{book.genre || 'Жалпы'}</span>
                  <span className="rating-pill">★ {book.rating ?? '—'}</span>
                </div>
                <h3>
                  <Link to={`/books/${book.id}`}>{book.title}</Link>
                </h3>
                <p className="book-author">
                  {book.author} {book.year ? `(${book.year})` : ''}
                </p>
                <p className="book-desc">{book.description}</p>
                <div className="card-actions">
                  <Link to={`/books/${book.id}`} className="btn btn-ghost">
                    Толығырақ
                  </Link>
                  <button
                    type="button"
                    className={isFav ? 'btn btn-primary' : 'btn btn-secondary'}
                    aria-pressed={isFav}
                    onClick={() => toggleFavourite(book.id)}
                  >
                    {isFav ? 'Таңдаулыда' : 'Таңдаулыға'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}