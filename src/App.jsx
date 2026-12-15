import { useEffect, useMemo, useState } from 'react';

const INITIAL_BOOKS = [
  {
    id: 1,
    title: 'Абай жолы',
    author: 'Мұхтар Әуезов',
    genre: 'Классика',
    year: 1942,
    rating: 4.9,
    description: 'Қазақ халқының өмірі мен рухани әлемін бейнелейтін эпопея роман.',
  },
  {
    id: 2,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'IT',
    year: 2008,
    rating: 4.8,
    description: 'Таза, түсінікті және оңай қолдауға болатын код жазу қағидаттары.',
  },
  {
    id: 3,
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt, David Thomas',
    genre: 'IT',
    year: 1999,
    rating: 4.7,
    description: 'Бағдарламашы шеберлігі мен жобалау тәжірибелері.',
  },
  {
    id: 4,
    title: 'Қан мен тер',
    author: 'Әбдіжәміл Нұрпейісов',
    genre: 'Классика',
    year: 1970,
    rating: 4.8,
    description: 'Тарихи кезең мен адам тағдыры туралы классикалық трилогия.',
  },
];

const TEXTS = {
  kk: {
    brand: 'Кітап каталогы',
    home: 'Басты',
    catalog: 'Каталог',
    favs: 'Таңдаулы',
    add: 'Кітап қосу',
    searchPlaceholder: 'Атауы немесе авторы бойынша іздеу...',
    allGenres: 'Барлық жанр',
    sortRating: 'Рейтинг бойынша',
    sortYear: 'Жылы бойынша',
    addFav: 'Таңдаулыға',
    inFav: 'Таңдаулыда',
    details: 'Толығырақ',
    back: 'Артқа',
    titleLabel: 'Кітап атауы *',
    authorLabel: 'Автор *',
    genreLabel: 'Жанр',
    yearLabel: 'Жылы',
    ratingLabel: 'Рейтинг (1–5)',
    descLabel: 'Сипаттама',
    saveBtn: 'Сақтау',
    empty: 'Кітаптар табылмады.',
  },
  ru: {
    brand: 'Каталог книг',
    home: 'Главная',
    catalog: 'Каталог',
    favs: 'Избранное',
    add: 'Добавить книгу',
    searchPlaceholder: 'Поиск по названию или автору...',
    allGenres: 'Все жанры',
    sortRating: 'По рейтингу',
    sortYear: 'По году',
    addFav: 'В избранное',
    inFav: 'В избранном',
    details: 'Подробнее',
    back: 'Назад',
    titleLabel: 'Название книги *',
    authorLabel: 'Автор *',
    genreLabel: 'Жанр',
    yearLabel: 'Год',
    ratingLabel: 'Рейтинг (1–5)',
    descLabel: 'Описание',
    saveBtn: 'Сохранить',
    empty: 'Книги не найдены.',
  },
  en: {
    brand: 'Book Catalog',
    home: 'Home',
    catalog: 'Catalog',
    favs: 'Favourites',
    add: 'Add Book',
    searchPlaceholder: 'Search by title or author...',
    allGenres: 'All genres',
    sortRating: 'By rating',
    sortYear: 'By year',
    addFav: 'Favourite',
    inFav: 'Favourited',
    details: 'Details',
    back: 'Back',
    titleLabel: 'Book title *',
    authorLabel: 'Author *',
    genreLabel: 'Genre',
    yearLabel: 'Year',
    ratingLabel: 'Rating (1–5)',
    descLabel: 'Description',
    saveBtn: 'Save',
    empty: 'No books found.',
  },
};

export default function App() {
  const [books, setBooks] = useState(() => {
    try {
      const saved = localStorage.getItem('bc_books');
      return saved ? JSON.parse(saved) : INITIAL_BOOKS;
    } catch {
      return INITIAL_BOOKS;
    }
  });

  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = localStorage.getItem('bc_favs');
      return saved ? JSON.parse(saved) : [1];
    } catch {
      return [1];
    }
  });

  const [route, setRoute] = useState('catalog');
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [lang, setLang] = useState('kk');
  const [dark, setDark] = useState(false);

  const [form, setForm] = useState({
    title: '',
    author: '',
    genre: 'IT',
    year: '2025',
    rating: '4.7',
    description: '',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    localStorage.setItem('bc_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('bc_favs', JSON.stringify(favourites));
  }, [favourites]);

  const t = TEXTS[lang] || TEXTS.kk;

  const genres = useMemo(() => {
    return ['all', ...new Set(books.map((b) => b.genre).filter(Boolean))];
  }, [books]);

  const visibleBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = books.filter((b) => {
      const okGenre = genre === 'all' || b.genre === genre;
      const okSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      return okGenre && okSearch;
    });

    return [...list].sort((a, b) =>
      sortBy === 'year' ? (b.year || 0) - (a.year || 0) : (b.rating || 0) - (a.rating || 0)
    );
  }, [books, search, genre, sortBy]);

  function toggleFav(id) {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function openDetails(id) {
    setSelectedBookId(id);
    setRoute('details');
  }

  function handleAddBook(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) {
      setFormError('Атауы мен авторын толтырыңыз.');
      return;
    }
    const created = {
      id: Date.now(),
      title: form.title.trim(),
      author: form.author.trim(),
      genre: form.genre.trim() || 'Жалпы',
      year: Number(form.year) || 2025,
      rating: Math.min(5, Math.max(1, Number(form.rating) || 4.5)),
      description: form.description.trim() || 'Жаңа қосылған кітап.',
    };
    setBooks((prev) => [created, ...prev]);
    setForm({
      title: '',
      author: '',
      genre: 'IT',
      year: '2025',
      rating: '4.7',
      description: '',
    });
    setFormError('');
    setRoute('catalog');
  }

  const selectedBook = books.find((b) => b.id === selectedBookId) || books[0];
  const favBooks = books.filter((b) => favourites.includes(b.id));

  const bg = dark ? '#0f172a' : '#f8fafc';
  const cardBg = dark ? '#1e293b' : '#ffffff';
  const fg = dark ? '#f8fafc' : '#0f172a';
  const muted = dark ? '#94a3b8' : '#475569';
  const border = dark ? '#334155' : '#e2e8f0';

  return (
    <div style={{ minHeight: '100vh', background: bg, color: fg, fontFamily: 'system-ui, sans-serif' }}>
      <header
        style={{
          background: cardBg,
          borderBottom: `1px solid ${border}`,
          padding: '14px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <strong style={{ fontSize: '18px' }}>{t.brand}</strong>

        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button type="button" onClick={() => setRoute('home')}>{t.home}</button>
          <button type="button" onClick={() => setRoute('catalog')}>{t.catalog}</button>
          <button type="button" onClick={() => setRoute('favs')}>
            {t.favs} ({favourites.length})
          </button>
          <button type="button" onClick={() => setRoute('add')}>{t.add}</button>
        </nav>

        <div style={{ display: 'flex', gap: '8px' }}>
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="kk">KK</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
          <button type="button" onClick={() => setDark((d) => !d)}>
            {dark ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '1120px', margin: '0 auto', padding: '24px' }}>
        {route === 'home' && (
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: '12px', padding: '24px' }}>
            <h1 style={{ marginTop: 0 }}>{t.brand}</h1>
            <p style={{ color: muted }}>
              Барлық кітап саны: <strong>{books.length}</strong> • Таңдаулылар: <strong>{favourites.length}</strong>
            </p>
            <button type="button" onClick={() => setRoute('catalog')}>
              {t.catalog} →
            </button>
          </div>
        )}

        {route === 'catalog' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
              <input
                type="search"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ flex: '1 1 240px', padding: '10px 12px', borderRadius: '8px', border: `1px solid ${border}` }}
              />
              <select value={genre} onChange={(e) => setGenre(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px' }}>
                {genres.map((g) => (
                  <option key={g} value={g}>
                    {g === 'all' ? t.allGenres : g}
                  </option>
                ))}
              </select>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ padding: '10px 12px', borderRadius: '8px' }}>
                <option value="rating">{t.sortRating}</option>
                <option value="year">{t.sortYear}</option>
              </select>
            </div>

            {visibleBooks.length === 0 ? (
              <p style={{ color: muted }}>{t.empty}</p>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: '16px',
                }}
              >
                {visibleBooks.map((book) => {
                  const isFav = favourites.includes(book.id);
                  return (
                    <article
                      key={book.id}
                      style={{
                        background: cardBg,
                        border: `1px solid ${border}`,
                        borderRadius: '12px',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '12px',
                      }}
                    >
                      <div>
                        <small style={{ color: muted }}>
                          {book.genre} • {book.year} • ★ {book.rating}
                        </small>
                        <h2 style={{ margin: '6px 0', fontSize: '18px' }}>{book.title}</h2>
                        <p style={{ margin: '0 0 8px', color: muted }}>{book.author}</p>
                        <p style={{ margin: 0, fontSize: '14px' }}>{book.description}</p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button type="button" onClick={() => openDetails(book.id)}>
                          {t.details}
                        </button>
                        <button type="button" onClick={() => toggleFav(book.id)}>
                          {isFav ? t.inFav : t.addFav}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {route === 'details' && selectedBook && (
          <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: '12px', padding: '24px' }}>
            <button type="button" onClick={() => setRoute('catalog')} style={{ marginBottom: '16px' }}>
              ← {t.back}
            </button>
            <h1 style={{ marginTop: 0 }}>{selectedBook.title}</h1>
            <p style={{ color: muted }}>
              {selectedBook.author} • {selectedBook.genre} • {selectedBook.year} • ★ {selectedBook.rating}
            </p>
            <p>{selectedBook.description}</p>
            <button type="button" onClick={() => toggleFav(selectedBook.id)}>
              {favourites.includes(selectedBook.id) ? t.inFav : t.addFav}
            </button>
          </div>
        )}

        {route === 'favs' && (
          <>
            <h1 style={{ marginTop: 0 }}>{t.favs}</h1>
            {favBooks.length === 0 ? (
              <p style={{ color: muted }}>{t.empty}</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
                {favBooks.map((book) => (
                  <article key={book.id} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: '12px', padding: '16px' }}>
                    <h2 style={{ marginTop: 0 }}>{book.title}</h2>
                    <p style={{ color: muted }}>{book.author}</p>
                    <button type="button" onClick={() => toggleFav(book.id)}>
                      {t.inFav}
                    </button>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {route === 'add' && (
          <form
            onSubmit={handleAddBook}
            style={{
              background: cardBg,
              border: `1px solid ${border}`,
              borderRadius: '12px',
              padding: '24px',
              maxWidth: '520px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <h1 style={{ marginTop: 0 }}>{t.add}</h1>
            {formError && <p style={{ color: '#dc2626', margin: 0 }}>{formError}</p>}

            <label>
              {t.titleLabel}
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
            </label>

            <label>
              {t.authorLabel}
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
            </label>

            <label>
              {t.genreLabel}
              <input
                type="text"
                value={form.genre}
                onChange={(e) => setForm({ ...form, genre: e.target.value })}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
            </label>

            <label>
              {t.yearLabel}
              <input
                type="number"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
            </label>

            <label>
              {t.ratingLabel}
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
            </label>

            <label>
              {t.descLabel}
              <textarea
                rows="3"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                style={{ width: '100%', padding: '8px', marginTop: '4px' }}
              />
            </label>

            <button type="submit">{t.saveBtn}</button>
          </form>
        )}
      </main>
    </div>
  );
}