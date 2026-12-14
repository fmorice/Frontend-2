import { Link, NavLink } from 'react-router';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="Fitness, inicio">
          <span className="wordmark-icon" aria-hidden="true">f.</span>
          <span>Fitness</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/entrenamientos">Entrenamientos</NavLink>
        </nav>
        <Link className="header-cta" to="/entrenamientos">Ver entrenamientos <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}