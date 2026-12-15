import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function HomePage() {
  const { books, favourites, loading, error, reloadBooks } = useApp();
  const topBooks = [...books].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3);

  return (
    <section className="page-section" aria-labelledby="home-heading">
      <div className="hero-box">
        <h1 id="home-heading">Кітап каталогы</h1>
        <p className="hero-subtitle">
          Кітаптарды іздеу, жанр мен рейтинг бойынша сүзгілеу, таңдаулыларға сақтау және жаңа кітап қосу веб-қосымшасы.
        </p>
        <div className="hero-actions">
          <Link to="/books" className="btn btn-primary">
            Каталогты ашу
          </Link>
          <Link to="/add" className="btn btn-secondary">
            Кітап қосу
          </Link>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-value">{books.length}</span>
          <span className="stat-label">Барлық кітап</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{favourites.length}</span>
          <span className="stat-label">Таңдаулылар</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">
            {books.length
              ? (books.reduce((acc, item) => acc + (Number(item.rating) || 0), 0) / books.length).toFixed(1)
              : '0.0'}
          </span>
          <span className="stat-label">Орташа рейтинг</span>
        </div>
      </div>

      {loading && <p role="status">Кітаптар жүктелуде...</p>}
      {error && (
        <div role="alert" className="alert-box">
          <p>{error}</p>
          <button type="button" className="btn btn-secondary" onClick={reloadBooks}>
            Қайта жүктеу
          </button>
        </div>
      )}

      <div className="section-header">
        <h2>Үздік рейтингті кітаптар</h2>
        <Link to="/books">Барлығын көру</Link>
      </div>

      <div className="books-grid">
        {topBooks.map((book) => (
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
          </article>
        ))}
      </div>
    </section>
  );
}