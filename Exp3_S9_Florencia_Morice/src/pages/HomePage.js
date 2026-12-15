import { Link } from 'react-router';

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span /> UNA BIBLIOTECA PARA TODOS</p>
          <h1 id="hero-title">Lecturas para Todos</h1>
          <p className="hero-copy">Explora el catálogo de libros y conoce la información sobre los préstamos.</p>
          <Link className="button button-light" to="/libros">Explorar catálogo <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-caption"><span>LECTURAS · CATÁLOGO · PRÉSTAMOS</span><span>Lecturas para todos</span></div>
      </section>

      <section className="home-intro content-width">
        <p className="eyebrow">DESCUBRE LA BIBLIOTECA</p>
        <div className="intro-grid">
          <h2>Un espacio para<br />cada lectura.</h2>
          <div>
            <p>Consulta el catálogo y conoce más sobre el servicio de préstamos de Lecturas para Todos.</p>
            <Link className="button button-dark" to="/prestamos">Consultar préstamos <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}