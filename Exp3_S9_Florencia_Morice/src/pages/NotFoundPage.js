import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="not-found content-width">
      <p className="eyebrow">404 · LIBRO NO ENCONTRADO</p>
      <h1>Este libro no está en nuestro catálogo.</h1>
      <p>Puedes volver al inicio o explorar los libros disponibles en nuestra biblioteca.</p>
      <Link className="button button-dark" to="/">
        Volver al inicio <span aria-hidden="true">↗</span>
      </Link>
      <Link className="underlined-link" to="/libros">
        Explorar catálogo <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
} 