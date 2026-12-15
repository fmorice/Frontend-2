import { Link, NavLink } from 'react-router';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" to="/" aria-label="Lecturas para Todos, inicio">
          <span className="wordmark-icon" aria-hidden="true">l.</span>
          <span>Lecturas para Todos</span>
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/libros">Catálogo de libros</NavLink>
          <NavLink to="/prestamos">Usuarios y préstamos</NavLink>
        </nav>
        <Link className="header-cta" to="/libros">Explorar libros <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}