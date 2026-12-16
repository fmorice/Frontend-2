import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LoadingMessage } from '../components/Feedback';
import { setBibliotecaData, setError, setLoading } from '../features/biblioteca/bibliotecaSlice';

const publicUrl = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
const apiBaseUrl = `${publicUrl}/api`;

export default function LoansPage() {
  const dispatch = useDispatch();
  const { libros, usuarios, prestamos, loading, error } = useSelector((state) => state.biblioteca);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    const loadLoans = async () => {
      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        const [booksResponse, usersResponse, loansResponse] = await Promise.all([
          fetch(`${apiBaseUrl}/libros`),
          fetch(`${apiBaseUrl}/usuarios`),
          fetch(`${apiBaseUrl}/prestamos`),
        ]);
        const failedResponse = [booksResponse, usersResponse, loansResponse]
          .find((response) => !response.ok);
        if (failedResponse) {
          throw new Error(`Una consulta REST respondió con HTTP ${failedResponse.status}.`);
        }

        const [booksData, usersData, loansData] = await Promise.all([
          booksResponse.json(),
          usersResponse.json(),
          loansResponse.json(),
        ]);
        if (active) {
          dispatch(setBibliotecaData({
            libros: Array.isArray(booksData) ? booksData : [],
            usuarios: Array.isArray(usersData) ? usersData : [],
            prestamos: Array.isArray(loansData) ? loansData : [],
          }));
        }
      } catch (requestError) {
        if (active) dispatch(setError(requestError.message || 'No se pudieron cargar los préstamos.'));
      } finally {
        if (active) dispatch(setLoading(false));
      }
    };

    loadLoans();
    return () => { active = false; };
  }, [dispatch, retryCount]);

  function retry() {
    setRetryCount((count) => count + 1);
  }

  const loans = prestamos.map((loan) => ({
    ...loan,
    usuario: usuarios.find((user) => String(user.id) === String(loan.usuarioId)) || null,
    libro: libros.find((book) => String(book.id) === String(loan.libroId)) || null,
  }));

  return (
    <section className="catalog-page content-width" aria-labelledby="loans-title">
      <header className="page-heading">
        <p className="eyebrow">LECTURAS PARA TODOS</p>
        <h1 id="loans-title">Usuarios y préstamos</h1>
        <p className="page-lede">Consulta los préstamos registrados, sus fechas y los datos de cada usuario y libro.</p>
      </header>

      {error && (
        <div className="api-notice" role="alert">
          <div>
            <strong>No se pudieron cargar los usuarios y préstamos</strong>
            <p>{error}</p>
          </div>
          <button className="text-button" type="button" onClick={retry}>Reintentar</button>
        </div>
      )}

      {loading ? <LoadingMessage>Cargando usuarios y préstamos...</LoadingMessage> : (
        <section className="activities-section" aria-labelledby="loans-list-title">
          <p className="eyebrow">REGISTRO</p>
          <h2 id="loans-list-title">Préstamos registrados</h2>
          {error ? (
            <p role="status">No se pudo cargar la lista de préstamos.</p>
          ) : loans.length > 0 ? (
            <div role="list" aria-label="Usuarios y préstamos">
              {loans.map((loan) => {
                const userName = loan.usuario?.nombre || 'Usuario no encontrado';
                const userEmail = loan.usuario?.correo || 'Usuario no encontrado';
                const bookTitle = loan.libro?.titulo || 'Libro no encontrado';
                const author = loan.libro?.autor || 'No disponible';
                const isbn = loan.libro?.isbn || 'No disponible';
                const status = loan.estado === 'prestado'
                  ? 'Prestado (activo)'
                  : loan.estado === 'devuelto'
                    ? 'Devuelto'
                    : loan.estado || 'Estado desconocido';

                return (
                  <article className="offer-row" role="listitem" key={loan.id}>
                    <div>
                      <h3>{userName}</h3>
                      <p>Correo electrónico: {userEmail}</p>
                      <p>Libro: {bookTitle}</p>
                      <p>Autor: {author}</p>
                      <p>ISBN: {isbn}</p>
                      <p>Fecha de préstamo: {loan.fechaPrestamo || 'No disponible'}</p>
                      <p>Fecha de devolución: {loan.fechaDevolucion || 'No disponible'}</p>
                    </div>
                    <div className="offer-price">
                      <strong>{status}</strong>
                      <span>Estado del préstamo</span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p role="status">No hay préstamos registrados.</p>
          )}
        </section>
      )}
    </section>
  );
}