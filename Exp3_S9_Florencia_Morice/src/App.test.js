
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { rest } from 'msw';
import { server } from './mocks/server';
import bibliotecaReducer from './features/biblioteca/bibliotecaSlice';
import database from '../db.json';
import { ApiNotice, LoadingMessage } from './components/Feedback';
import App from './App';

const apiBaseUrl = `${(process.env.PUBLIC_URL || '').replace(/\/$/, '')}/api`;

function createTestStore() {
  return configureStore({
    reducer: {
      biblioteca: bibliotecaReducer,
    },
  });
}

function renderApp(route = '#/') {
  window.location.hash = route;

  return render(
    <Provider store={createTestStore()}>
      <App />
    </Provider>
  );
}

beforeEach(() => {
  window.location.hash = '#/';
});

afterEach(() => {
  server.resetHandlers();
  window.location.hash = '#/';
});

// 1. Página de inicio
test('muestra el título principal de la biblioteca en el inicio', () => {
  renderApp();

  expect(
    screen.getByRole('heading', { name: 'Lecturas para Todos' })
  ).toBeInTheDocument();
});

// 2. Navegación al catálogo
test('permite navegar desde el inicio al catálogo', async () => {
  renderApp();

  fireEvent.click(
    screen.getByRole('link', { name: /Explorar catálogo/ })
  );

  expect(
    await screen.findByRole('heading', { name: 'Catálogo de libros' })
  ).toBeInTheDocument();
});

// 3. Carga de libros
test('carga y muestra los nueve libros del catálogo', async () => {
  renderApp('#/libros');

  for (const book of database.libros) {
    expect(
      await screen.findByRole('heading', { name: book.titulo })
    ).toBeInTheDocument();
  }
});

// 4. Datos y disponibilidad
test('muestra autor, ISBN y disponibilidad de los libros', async () => {
  renderApp('#/libros');

  const bookHeading = await screen.findByRole('heading', {
    name: 'El jardín de las lunas',
  });

  expect(bookHeading).toBeInTheDocument();

  expect(
    screen.getByText(/Autor:\s*Clara Montes/)
  ).toBeInTheDocument();

  expect(
    screen.getAllByText(/9780000000019/).length
  ).toBeGreaterThan(0);

  expect(
    screen.getAllByText(/Total de copias:\s*4/).length
  ).toBeGreaterThan(0);

  expect(
    screen.getAllByText(/Copias prestadas:\s*1/).length
  ).toBeGreaterThan(0);

  expect(
    screen.getAllByText(/Copias disponibles:\s*3/).length
  ).toBeGreaterThan(0);
});

// 5. Filtro por género
test('permite filtrar el catálogo por género', async () => {
  renderApp('#/libros');

  await screen.findByRole('heading', {
    name: 'El jardín de las lunas',
  });

  fireEvent.change(screen.getByLabelText('Filtrar por género'), {
    target: { value: 'Ciencia ficción' },
  });

  expect(
    screen.getByRole('heading', { name: 'Órbita de papel' })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('heading', {
      name: 'El archivo de las estrellas',
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('heading', { name: 'Mañana en Europa' })
  ).toBeInTheDocument();

  expect(
    screen.queryByRole('heading', {
      name: 'El jardín de las lunas',
    })
  ).not.toBeInTheDocument();
});

// 6. Máximo de diez libros
test('limita a diez los libros mostrados por género', async () => {
  const manyBooks = Array.from({ length: 12 }, (_, index) => ({
    ...database.libros[0],
    id: index + 1,
    titulo: `Libro de prueba ${index + 1}`,
  }));

  server.use(
    rest.get(`${apiBaseUrl}/libros`, (req, res, ctx) =>
      res(ctx.json(manyBooks))
    )
  );

  renderApp('#/libros');

  expect(
    await screen.findByRole('heading', {
      name: 'Libro de prueba 1',
    })
  ).toBeInTheDocument();

  expect(screen.getAllByRole('article')).toHaveLength(10);

  expect(
    screen.queryByRole('heading', {
      name: 'Libro de prueba 11',
    })
  ).not.toBeInTheDocument();
});

// 7. Error y reintento REST
test('muestra un mensaje cuando ocurre un error al cargar el catálogo y permite reintentar', async () => {
  let attempts = 0;

  server.use(
    rest.get(`${apiBaseUrl}/libros`, (req, res, ctx) => {
      attempts += 1;

      if (attempts === 1) {
        return res.networkError('Sin conexión');
      }

      return res(ctx.json(database.libros));
    })
  );

  renderApp('#/libros');

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No se pudo cargar el catálogo'
  );

  fireEvent.click(
    screen.getByRole('button', { name: 'Reintentar' })
  );

  expect(
    await screen.findByRole('heading', {
      name: 'El jardín de las lunas',
    })
  ).toBeInTheDocument();

  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(attempts).toBe(2);
});

// 8. Navegación al detalle
test('permite abrir el detalle de un libro desde el catálogo', async () => {
  renderApp('#/libros');

  const bookLink = await screen.findByRole('link', {
    name: 'El jardín de las lunas',
  });

  fireEvent.click(bookLink);

  expect(
    await screen.findByRole('heading', {
      name: 'El jardín de las lunas',
    })
  ).toBeInTheDocument();
});

// 9. Detalle GraphQL
test('muestra los detalles y los préstamos activos de un libro mediante GraphQL', async () => {
  renderApp('#/libros/1');

  expect(
    await screen.findByRole('heading', {
      name: 'El jardín de las lunas',
    })
  ).toBeInTheDocument();

  expect(await screen.findByText('Clara Montes')).toBeInTheDocument();
  expect(screen.getByText('9780000000019')).toBeInTheDocument();
  expect(screen.getByText('Ana Rivera')).toBeInTheDocument();
  expect(
    screen.getByText('ana.rivera@example.test')
  ).toBeInTheDocument();

  expect(
    screen.getByText(/Fecha de préstamo:\s*2026-12-01/)
  ).toBeInTheDocument();

  expect(
    screen.getByText(/Fecha de devolución:\s*2026-12-29/)
  ).toBeInTheDocument();
});

// 10. Registro de los diez préstamos
test('muestra los préstamos y los datos de los usuarios', async () => {
  renderApp('#/prestamos');

  const loans = await screen.findAllByRole('listitem');

  expect(loans).toHaveLength(10);

  expect(loans[0]).toHaveTextContent('Ana Rivera');
  expect(loans[0]).toHaveTextContent('ana.rivera@example.test');
  expect(loans[0]).toHaveTextContent('El jardín de las lunas');
  expect(loans[0]).toHaveTextContent('9780000000019');
  expect(loans[0]).toHaveTextContent('2026-12-01');
  expect(loans[0]).toHaveTextContent('2026-12-29');
  expect(loans[0]).toHaveTextContent('Prestado (activo)');

  expect(loans[1]).toHaveTextContent('Diego Luna');
  expect(loans[1]).toHaveTextContent('La torre de cristal verde');

  expect(loans[2]).toHaveTextContent('Sofía Campos');
  expect(loans[2]).toHaveTextContent('El mapa de los susurros');
  expect(loans[2]).toHaveTextContent('Devuelto');

  expect(loans[3]).toHaveTextContent('Leo Méndez');
  expect(loans[3]).toHaveTextContent('Órbita de papel');

  expect(loans[4]).toHaveTextContent('Valentina Cruz');
  expect(loans[4]).toHaveTextContent('El archivo de las estrellas');

  expect(loans[5]).toHaveTextContent('Marco Vega');
  expect(loans[5]).toHaveTextContent('Mañana en Europa');

  expect(loans[7]).toHaveTextContent('Ana Rivera');
  expect(loans[7]).toHaveTextContent('La última llave del puerto');

  expect(loans[8]).toHaveTextContent('Sofía Campos');
  expect(loans[8]).toHaveTextContent('Sombras en la estación');

  expect(loans[9]).toHaveTextContent('Leo Méndez');
  expect(loans[9]).toHaveTextContent('El reloj de la plaza');
});

// 11. Página no encontrada
test('muestra la página 404 para una ruta desconocida', () => {
  renderApp('#/ruta-desconocida');

  expect(
    screen.getByRole('heading', {
      name: 'Este libro no está en nuestro catálogo.',
    })
  ).toBeInTheDocument();

  expect(
    screen.getByRole('link', { name: /Volver al inicio/ })
  ).toBeInTheDocument();
});

// 12. Mensaje de carga
test('muestra LoadingMessage con su texto predeterminado', () => {
  render(<LoadingMessage />);

  expect(screen.getByRole('status')).toHaveTextContent(
    'Cargando información...'
  );
});

// 13. ApiNotice sin error
test('no muestra ApiNotice cuando no existe un error', () => {
  const { container } = render(
    <ApiNotice
      error={null}
      service="la API de prueba"
      onRetry={jest.fn()}
    />
  );

  expect(container).toBeEmptyDOMElement();
});

// 14, 15 y 16. Tipos de errores de API
test.each([
  ['connection', 'No hay conexión con la API de prueba'],
  ['http', 'Respuesta HTTP no exitosa en la API de prueba'],
  ['response', 'No se pudo leer la respuesta de la API de prueba'],
])('muestra ApiNotice para el error %s', (type, title) => {
  const onRetry = jest.fn();

  render(
    <ApiNotice
      error={{ type, message: 'Error de prueba.' }}
      service="la API de prueba"
      onRetry={onRetry}
    />
  );

  expect(screen.getByRole('alert')).toHaveTextContent(title);
  expect(screen.getByRole('alert')).toHaveTextContent('Error de prueba.');

  fireEvent.click(
    screen.getByRole('button', { name: 'Reintentar' })
  );

  expect(onRetry).toHaveBeenCalledTimes(1);
});
