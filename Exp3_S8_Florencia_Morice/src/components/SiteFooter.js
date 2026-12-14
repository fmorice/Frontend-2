import { Link } from 'react-router';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link className="wordmark footer-wordmark" to="/">
        <span className="wordmark-icon" aria-hidden="true">f.</span>
        <span>Fitness</span>
      </Link>
      <p>Entrena a tu ritmo, todos los días.</p>
      <span className="footer-note">Cardio · Fuerza · Flexibilidad</span>
    </footer>
  );
}