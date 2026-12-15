import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function AddBookPage() {
  const { addBook } = useApp();
  const navigate = useNavigate();

  const [values, setValues] = useState({
    title: '',
    author: '',
    genre: 'IT',
    year: '2025',
    rating: '4.5',
    description: '',
  });
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState('');

  const errors = useMemo(() => {
    const next = {};
    if (!values.title.trim()) {
      next.title = 'Кітап атауын енгізіңіз.';
    } else if (values.title.trim().length < 2) {
      next.title = 'Атауы кемінде 2 таңбадан тұруы керек.';
    }

    if (!values.author.trim()) {
      next.author = 'Автордың аты-жөнін енгізіңіз.';
    }

    const numericYear = Number(values.year);
    if (!values.year || Number.isNaN(numericYear) || numericYear < 1000 || numericYear > 2026) {
      next.year = 'Жыл 1000 мен 2026 аралығында болуы керек.';
    }

    const numericRating = Number(values.rating);
    if (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      next.rating = 'Рейтинг 1.0 мен 5.0 аралығында болуы керек.';
    }

    return next;
  }, [values]);

  const isValid = Object.keys(errors).length === 0;

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmittedNotice('');
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched({ title: true, author: true, year: true, rating: true });
    if (!isValid || submitting) return;

    setSubmitting(true);
    try {
      const created = await addBook(values);
      setSubmittedNotice(`"${created.title}" каталогқа қосылды.`);
      navigate(`/books/${created.id}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="page-section" aria-labelledby="add-heading">
      <h1 id="add-heading">Жаңа кітап қосу</h1>

      {submittedNotice && (
        <p role="status" className="success-banner">
          {submittedNotice}
        </p>
      )}

      <form className="book-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="book-title">Кітап атауы *</label>
          <input
            id="book-title"
            name="title"
            type="text"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.title && errors.title)}
            aria-describedby={touched.title && errors.title ? 'title-error' : undefined}
          />
          {touched.title && errors.title && (
            <span id="title-error" className="error-text" role="alert">
              {errors.title}
            </span>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="book-author">Автор *</label>
          <input
            id="book-author"
            name="author"
            type="text"
            value={values.author}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.author && errors.author)}
            aria-describedby={touched.author && errors.author ? 'author-error' : undefined}
          />
          {touched.author && errors.author && (
            <span id="author-error" className="error-text" role="alert">
              {errors.author}
            </span>
          )}
        </div>

        <div className="form-row-2">
          <div className="field-group">
            <label htmlFor="book-genre">Жанр</label>
            <select id="book-genre" name="genre" value={values.genre} onChange={handleChange}>
              <option value="Классика">Классика</option>
              <option value="IT">IT</option>
              <option value="Психология">Психология</option>
              <option value="Тарих">Тарих</option>
              <option value="Жалпы">Жалпы</option>
            </select>
          </div>

          <div className="field-group">
            <label htmlFor="book-year">Шыққан жылы *</label>
            <input
              id="book-year"
              name="year"
              type="number"
              value={values.year}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(touched.year && errors.year)}
            />
            {touched.year && errors.year && (
              <span className="error-text" role="alert">
                {errors.year}
              </span>
            )}
          </div>
        </div>

        <div className="field-group">
          <label htmlFor="book-rating">Рейтинг (1.0 – 5.0) *</label>
          <input
            id="book-rating"
            name="rating"
            type="number"
            step="0.1"
            min="1"
            max="5"
            value={values.rating}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.rating && errors.rating)}
          />
          {touched.rating && errors.rating && (
            <span className="error-text" role="alert">
              {errors.rating}
            </span>
          )}
        </div>

        <div className="field-group">
          <label htmlFor="book-description">Сипаттама</label>
          <textarea
            id="book-description"
            name="description"
            rows="4"
            value={values.description}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={!isValid || submitting}>
          {submitting ? 'Сақталуда...' : 'Кітапты сақтау'}
        </button>
      </form>
    </section>
  );
}