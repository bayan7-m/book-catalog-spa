import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-section not-found-box" aria-labelledby="not-found-heading">
      <h1 id="not-found-heading">404 — Бет табылмады</h1>
      <p>Сіз іздеген бет жоқ немесе мекенжайы өзгертілген.</p>
      <Link to="/" className="btn btn-primary">
        Басты бетке өту
      </Link>
    </section>
  );
}