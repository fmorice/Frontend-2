import { Link } from 'react-router';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="wordmark footer-wordmark" to="/">
        <span className="wordmark-icon" aria-hidden="true">l.</span>
        <span>Lecturas para Todos</span>
      </Link>
      <p>Un espacio para descubrir nuevas historias y compartir lecturas.</p>
      <span className="footer-note">Libros · Lecturas · Comunidad</span>
    </footer>
  );
}