import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="not-found content-width">
      <p className="eyebrow">404 · ENTRENAMIENTO NO ENCONTRADO</p>
      <h1>Este entrenamiento no está en nuestra lista.</h1>
      <p>Puedes volver al inicio o explorar el catálogo de entrenamientos.</p>
      <Link className="button button-dark" to="/">Volver al inicio <span aria-hidden="true">↗</span></Link>
      <Link className="underlined-link" to="/entrenamientos">Explorar entrenamientos <span aria-hidden="true">→</span></Link>
    </section>
  );
}