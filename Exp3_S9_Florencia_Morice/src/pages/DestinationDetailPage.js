import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { LoadingMessage } from '../components/Feedback';

const libroDetailsQuery = `
  query LibroDetails($libroId: ID!) {
    libroDetails(libroId: $libroId) {
      id
      titulo
      autor
      isbn
      genero
      descripcion
      totalCopias
      copiasPrestadas
      copiasDisponibles
      usuariosConPrestamo {
        usuario {
          id
          nombre
          correo
        }
        prestamo {
          fechaPrestamo
          fechaDevolucion
          estado
        }
      }
    }
  }
`;

const publicUrl = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
const apiBaseUrl = `${publicUrl}/api`;

export default function DestinationDetailPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [loadedId, setLoadedId] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadedId(null);
    setBook(null);
    setDetails(null);
    setError(null);
    setNotFound(false);

    const loadBook = async () => {
      try {
        const booksResponse = await fetch(`${apiBaseUrl}/libros`);
        if (!booksResponse.ok) {
          throw new Error(`La consulta REST respondió con HTTP ${booksResponse.status}.`);
        }

        const books = await booksResponse.json();
        const selectedBook = books.find((item) => String(item.id) === String(id));
        if (!selectedBook) {
          if (active) setNotFound(true);
          return;
        }
        if (active) setBook(selectedBook);

        const detailsResponse = await fetch(`${publicUrl}/graphql`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: libroDetailsQuery,
            variables: { libroId: id },
          }),
        });
        if (!detailsResponse.ok) {
          throw new Error(`La consulta GraphQL respondió con HTTP ${detailsResponse.status}.`);
        }

        const result = await detailsResponse.json();
        if (result.errors?.length) throw new Error(result.errors[0].message);
        if (!result.data?.libroDetails) {
          throw new Error('GraphQL no devolvió los detalles de este libro.');
        }
        if (active) setDetails(result.data.libroDetails);
      } catch (requestError) {
        if (active) setError(requestError.message || 'No se pudo cargar el libro.');
      } finally {
        if (active) {
          setLoading(false);
          setLoadedId(id);
        }
      }
    };

    loadBook();
    return () => { active = false; };
  }, [id, retryCount]);

  function retry() {
    setLoading(true);
    setLoadedId(null);
    setBook(null);
    setDetails(null);
    setError(null);
    setNotFound(false);
    setRetryCount((count) => count + 1);
  }

  if (loading || loadedId !== id) return <LoadingMessage>Cargando libro y préstamos...</LoadingMessage>;

  if (notFound) {
    return (
      <section className="not-found content-width" aria-labelledby="not-found-title">
        <p className="eyebrow">LIBRO NO ENCONTRADO</p>
        <h1 id="not-found-title">No encontramos este libro.</h1>
        <Link className="underlined-link" to="/libros">Volver al catálogo <span aria-hidden="true">→</span></Link>
      </section>
    );
  }

  if (!book) {
    return (
      <section className="not-found content-width" aria-labelledby="load-error-title">
        <p className="eyebrow">LECTURAS PARA TODOS</p>
        <h1 id="load-error-title">No pudimos cargar este libro.</h1>
        <div className="api-notice" role="alert">
          <div>
            <strong>Error al consultar el catálogo</strong>
            <p>{error || 'Inténtalo de nuevo.'}</p>
          </div>
          <button className="text-button" type="button" onClick={retry}>Reintentar</button>
        </div>
        <Link className="underlined-link" to="/libros">Volver al catálogo <span aria-hidden="true">→</span></Link>
      </section>
    );
  }

  const activeLoans = details?.usuariosConPrestamo || [];
  const displayBook = details || book;

  return (
    <article className="detail-page book-detail-page">
      <section className="detail-content content-width">
        <Link className="underlined-link" to="/libros"><span aria-hidden="true">←</span> Volver al catálogo</Link>
        <div className="page-heading book-detail-heading">
          <p className="eyebrow">{displayBook.genero}</p>
          <h1>{displayBook.titulo}</h1>
          <p className="page-lede">{displayBook.descripcion}</p>
        </div>

        {error && (
          <div className="api-notice" role="alert">
            <div>
              <strong>No se pudieron cargar los datos de préstamos</strong>
              <p>{error} Puedes volver a intentarlo.</p>
            </div>
            <button className="text-button" type="button" onClick={retry}>Reintentar</button>
          </div>
        )}

        <section className="activities-section" aria-labelledby="book-details-heading">
          <p className="eyebrow">FICHA DEL LIBRO</p>
          <h2 id="book-details-heading">Detalles del libro</h2>
          <div className="book-facts">
            <div className="offer-row"><h3>Autor</h3><p>{displayBook.autor}</p></div>
            <div className="offer-row"><h3>ISBN</h3><p>{displayBook.isbn}</p></div>
            <div className="offer-row"><h3>Género</h3><p>{displayBook.genero}</p></div>
            <div className="offer-row"><h3>Total de copias</h3><p>{displayBook.totalCopias}</p></div>
            <div className="offer-row"><h3>Copias prestadas</h3><p>{details ? details.copiasPrestadas : 'No disponible'}</p></div>
            <div className="offer-row"><h3>Copias disponibles</h3><p>{details ? details.copiasDisponibles : 'No disponible'}</p></div>
          </div>
        </section>

        <section className="activities-section" aria-labelledby="loans-heading">
          <p className="eyebrow">PRÉSTAMOS ACTIVOS</p>
          <h2 id="loans-heading">Usuarios con préstamos</h2>
          {error ? (
            <p role="status">No se pudo cargar la información de usuarios con préstamos activos.</p>
          ) : activeLoans.length > 0 ? (
            <div className="loan-list">
              {activeLoans.map(({ usuario, prestamo }) => (
                <article className="offer-row" key={`${usuario.id}-${prestamo.fechaPrestamo}`}>
                  <div>
                    <h3>{usuario.nombre}</h3>
                    <p>{usuario.correo}</p>
                    <p>Fecha de préstamo: {prestamo.fechaPrestamo}</p>
                    <p>Fecha de devolución: {prestamo.fechaDevolucion}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p>No hay usuarios con préstamos activos para este libro.</p>
          )}
        </section>
      </section>
    </article>
  );
}