import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function BookDetailsPage() {
  const { id } = useParams();
  const { books, favourites, toggleFavourite, loading } = useApp();

  if (loading) {
    return (
      <section className="page-section">
        <p role="status">Кітап деректері жүктелуде...</p>
      </section>
    );
  }

  const book = books.find((item) => String(item.id) === String(id));

  if (!book) {
    return (
      <section className="page-section" aria-labelledby="not-found-book">
        <h1 id="not-found-book">Кітап табылмады</h1>
        <p>Көрсетілген ID бойынша кітап каталогта жоқ.</p>
        <Link to="/books" className="btn btn-primary">
          Каталогқа оралу
        </Link>
      </section>
    );
  }

  const isFav = favourites.includes(String(book.id));

  return (
    <section className="page-section details-card" aria-labelledby="book-title">
      <div className="details-meta-top">
        <span className="badge">{book.genre || 'Жалпы'}</span>
        <span className="rating-pill">★ {book.rating ?? '—'}</span>
        {book.year && <span className="year-text">{book.year} ж.</span>}
      </div>

      <h1 id="book-title">{book.title}</h1>
      <p className="book-author-lg">Авторы: {book.author}</p>
      <p className="details-description">
        {book.description || 'Бұл кітапқа қосымша сипаттама енгізілмеген.'}
      </p>

      <div className="card-actions">
        <button
          type="button"
          className={isFav ? 'btn btn-primary' : 'btn btn-secondary'}
          aria-pressed={isFav}
          onClick={() => toggleFavourite(book.id)}
        >
          {isFav ? 'Таңдаулыдан алу' : 'Таңдаулыға қосу'}
        </button>
        <Link to="/books" className="btn btn-ghost">
          Каталогқа қайту
        </Link>
      </div>
    </section>
  );
}