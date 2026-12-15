import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function FavouritesPage() {
  const { books, favourites, toggleFavourite } = useApp();
  const favBooks = books.filter((book) => favourites.includes(String(book.id)));

  return (
    <section className="page-section" aria-labelledby="fav-heading">
      <div className="section-header">
        <h1 id="fav-heading">Таңдаулы кітаптар</h1>
        <span className="count-text">{favBooks.length} кітап</span>
      </div>

      {favBooks.length === 0 ? (
        <div className="empty-box" role="status">
          <p>Таңдаулы кітаптар тізімі әзірше бос.</p>
          <Link to="/books" className="btn btn-primary">
            Кітаптарды қарау
          </Link>
        </div>
      ) : (
        <div className="books-grid">
          {favBooks.map((book) => (
            <article key={book.id} className="book-card">
              <div className="card-top">
                <span className="badge">{book.genre || 'Жалпы'}</span>
                <span className="rating-pill">★ {book.rating ?? '—'}</span>
              </div>
              <h3>
                <Link to={`/books/${book.id}`}>{book.title}</Link>
              </h3>
              <p className="book-author">{book.author}</p>
              <p className="book-desc">{book.description}</p>
              <div className="card-actions">
                <Link to={`/books/${book.id}`} className="btn btn-ghost">
                  Толығырақ
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => toggleFavourite(book.id)}
                >
                  Өшіру
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}