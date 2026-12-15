import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { LoadingMessage } from '../components/Feedback';
import {
  setBibliotecaData,
  setError,
  setLoading,
} from '../features/biblioteca/bibliotecaSlice';

const apiBaseUrl = (process.env.REACT_APP_REST_API_URL || 'http://localhost:3001')
  .replace(/\/entrenamientos\/?$/, '')
  .replace(/\/$/, '');

const genres = ['Fantasía', 'Ciencia ficción', 'Misterio'];

export default function DestinationsPage() {
  const dispatch = useDispatch();

  const {
    libros,
    usuarios,
    prestamos,
    loading,
    error,
  } = useSelector((state) => state.biblioteca);

  const usuariosRef = useRef(usuarios);
  const [selectedGenre, setSelectedGenre] = useState('Todos');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    usuariosRef.current = usuarios;
  }, [usuarios]);

  useEffect(() => {
    let active = true;

    const loadCatalog = async () => {
      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        const [booksResponse, loansResponse] = await Promise.all([
          fetch(`${apiBaseUrl}/libros`),
          fetch(`${apiBaseUrl}/prestamos`),
        ]);

        if (!booksResponse.ok || !loansResponse.ok) {
          throw new Error(
            `Libros: HTTP ${booksResponse.status}; préstamos: HTTP ${loansResponse.status}.`,
          );
        }

        const [booksData, loansData] = await Promise.all([
          booksResponse.json(),
          loansResponse.json(),
        ]);

        if (active) {
          dispatch(
            setBibliotecaData({
              libros: Array.isArray(booksData) ? booksData : [],
              usuarios: Array.isArray(usuariosRef.current)
                ? usuariosRef.current
                : [],
              prestamos: Array.isArray(loansData) ? loansData : [],
            }),
          );
        }
      } catch (requestError) {
        if (active) {
          dispatch(
            setError(
              requestError.message || 'No se pudo cargar el catálogo.',
            ),
          );
        }
      } finally {
        if (active) {
          dispatch(setLoading(false));
        }
      }
    };

    loadCatalog();

    return () => {
      active = false;
    };
  }, [dispatch, retryCount]);

  const booksByGenre = libros.filter(
    (book) => selectedGenre === 'Todos' || book.genero === selectedGenre,
  );

  const genreCounts = {};

  const visibleBooks = booksByGenre.filter((book) => {
    const count = genreCounts[book.genero] || 0;

    if (count >= 10) {
      return false;
    }

    genreCounts[book.genero] = count + 1;
    return true;
  });

  return (
    <section
      className="catalog-page content-width container py-4"
      aria-labelledby="catalog-title"
    >
      <div className="page-heading mb-4">
        <p className="eyebrow">LECTURAS PARA TODOS</p>
        <h1 id="catalog-title">Catálogo de libros</h1>
        <p className="page-lede">
          Explora los títulos disponibles en nuestra biblioteca.
        </p>
      </div>

      <div className="genre-filters mb-4">
        <label className="eyebrow d-block mb-2" htmlFor="genre-filter">
          Filtrar por género
        </label>

        <select
          id="genre-filter"
          className="genre-select form-select"
          value={selectedGenre}
          onChange={(event) => setSelectedGenre(event.target.value)}
        >
          <option value="Todos">Todos los géneros</option>

          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="api-notice alert alert-danger" role="alert">
          <div>
            <strong>No se pudo cargar el catálogo de libros y préstamos.</strong>
            <p className="mb-2">{error}</p>
          </div>

          <button
            className="text-button btn btn-outline-danger"
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Reintentar
          </button>
        </div>
      )}

      {loading ? (
        <LoadingMessage>
          Cargando catálogo de libros...
        </LoadingMessage>
      ) : visibleBooks.length > 0 ? (
        <div className="destination-grid catalog-grid workout-grid row g-4">
          {visibleBooks.map((book) => {
            const borrowedCopies = prestamos.filter(
              (loan) =>
                String(loan.libroId) === String(book.id) &&
                loan.estado === 'prestado',
            ).length;

            const availableCopies = Math.max(
              0,
              Number(book.totalCopias || 0) - borrowedCopies,
            );

            return (
              <div className="col-12 col-md-6 col-lg-4" key={book.id}>
                <article className="destination-card card h-100">
                  <div className="destination-card-content card-body">
                    <p className="destination-country badge text-bg-secondary">
                      {book.genero}
                    </p>

                    <h2 className="card-title">
                      <Link to={`/libros/${book.id}`}>
                        {book.titulo}
                      </Link>
                    </h2>

                    <p className="book-author">
                      Autor: {book.autor}
                    </p>

                    <p className="destination-description card-text">
                      {book.descripcion}
                    </p>

                    <div
                      className="activity-list mb-3"
                      role="group"
                      aria-label={`Datos de ${book.titulo}`}
                    >
                      <span className="activity-label d-block">
                        ISBN: {book.isbn}
                      </span>

                      <span className="activity-label d-block">
                        Total de copias: {book.totalCopias}
                      </span>

                      <span className="activity-label d-block">
                        Copias prestadas: {borrowedCopies}
                      </span>

                      <span className="activity-label d-block">
                        Copias disponibles: {availableCopies}
                      </span>
                    </div>

                    <Link
                      className="underlined-link btn btn-outline-success"
                      to={`/libros/${book.id}`}
                    >
                      Ver detalle →
                    </Link>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      ) : (
        !error && (
          <p className="alert alert-info" role="status">
            No hay libros para mostrar en este género.
          </p>
        )
      )}
    </section>
  );
}
