import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { rest, graphql } from 'msw';
import { server } from './mocks/server';
import destinations from './data/destinations';
import App from './App';

const graphqlApi = graphql.link('http://localhost:4000/graphql');

function offerResponse(id, flight, hotel) {
  const destination = destinations.find(
    (item) => String(item.id) === String(id)
  );

  return {
    travelOffers: {
      flights: [
        {
          id: `flight-${id}`,
          destinoId: String(id),
          destino: destination?.nombre || 'Destino',
          aerolinea: flight,
          precio: 280,
          fecha: '2026-12-12',
          disponibilidad: true,
        },
      ],
      hotels: [
        {
          id: `hotel-${id}`,
          destinoId: String(id),
          destino: destination?.nombre || 'Destino',
          nombre: hotel,
          precioPorNoche: 95,
          categoria: 4,
          disponibilidad: true,
        },
      ],
    },
  };
}

afterEach(() => {
  window.history.replaceState({}, '', '/');
});

test('loads featured destinations on the travel home and links to the catalog', async () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: /Hay lugares que te encuentran/ })
  ).toBeInTheDocument();

  expect(
    await screen.findByRole('heading', { name: 'Valle Sagrado' })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('link', { name: /Explorar destinos/ }));

  expect(
    await screen.findByRole('heading', {
      name: /Destinos para salir de la rutina/,
    })
  ).toBeInTheDocument();

  expect(
    await screen.findByRole('heading', { name: 'Valle Sagrado' })
  ).toBeInTheDocument();
});

test('loads destinations from the REST API', async () => {
  window.location.hash = '#/destinos';
  render(<App />);

  expect(
    await screen.findByRole('heading', { name: 'Valle Sagrado' })
  ).toBeInTheDocument();
});

test('shows home fallback destinations and retries the REST request', async () => {
  let attempts = 0;

  server.use(
    rest.get('http://localhost:3001/destinos', (req, res, ctx) => {
      attempts += 1;

      if (attempts === 1) {
        return res.networkError('offline');
      }

      return res(ctx.json(destinations));
    })
  );

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'datos de respaldo'
  );

  expect(
    await screen.findByRole('heading', { name: 'Valle Sagrado' })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

  expect(
    await screen.findByRole('heading', { name: 'Valle Sagrado' })
  ).toBeInTheDocument();

  expect(attempts).toBe(2);
});

test('shows a distinct connection error, fallback data, and retry action', async () => {
  let attempts = 0;

  server.use(
    rest.get('http://localhost:3001/destinos', (req, res, ctx) => {
      attempts += 1;

      if (attempts === 1) {
        return res.networkError('offline');
      }

      return res(ctx.json(destinations));
    })
  );

  window.location.hash = '#/destinos';
  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No hay conexión con la API REST'
  );

  expect(screen.getByRole('alert')).toHaveTextContent('datos de respaldo');

  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

  expect(
    await screen.findByRole('heading', { name: 'Valle Sagrado' })
  ).toBeInTheDocument();

  expect(attempts).toBe(2);
});

test('distinguishes a non-successful HTTP response', async () => {
  server.use(
    rest.get('http://localhost:3001/destinos', (req, res, ctx) => {
      return res(ctx.status(503), ctx.json({}));
    })
  );

  window.location.hash = '#/destinos';
  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Respuesta HTTP no exitosa'
  );

  expect(screen.getByRole('alert')).toHaveTextContent('HTTP 503');
});

test('loads destination details, flights, and hotels from the independent GraphQL API', async () => {
  window.location.hash = '#/destinos/1';
  render(<App />);

  expect(
    await screen.findByRole('heading', { name: 'Valle Sagrado' })
  ).toBeInTheDocument();

  expect(
    await screen.findByRole('heading', { name: 'Vuelos' })
  ).toBeInTheDocument();

  expect(await screen.findByText('Andes Air')).toBeInTheDocument();
  expect(screen.getByText('Casa Andina')).toBeInTheDocument();
});

test('clears previous offers and ignores late responses when changing destination', async () => {
  let resolveSecondOffers;

  server.use(
    graphqlApi.query('DestinationOffers', (req, res, ctx) => {
      const id = String(req.variables.destinoId);

      if (id === '1') {
        return res(
          ctx.data(offerResponse('1', 'Vuelo Valle', 'Hotel Valle'))
        );
      }

      return new Promise((resolve) => {
        resolveSecondOffers = () => {
          resolve(
            res(
              ctx.data(
                offerResponse('2', 'Vuelo Caribe', 'Hotel Caribe')
              )
            )
          );
        };
      });
    })
  );

  window.location.hash = '#/destinos/1';
  render(<App />);

  expect(await screen.findByText('Vuelo Valle')).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole('link', { name: /Todos los destinos/ })
  );

  fireEvent.click(
    await screen.findByRole('link', {
      name: 'Descubrir Cartagena de Indias',
    })
  );

  expect(await screen.findByRole('status')).toHaveTextContent(
    'Cargando destino y opciones de viaje'
  );

  expect(screen.queryByText('Vuelo Valle')).not.toBeInTheDocument();

  await waitFor(() => {
    expect(resolveSecondOffers).toBeDefined();
  });

  await act(async () => {
    resolveSecondOffers();
  });

  expect(await screen.findByText('Vuelo Caribe')).toBeInTheDocument();
  expect(screen.getByText('Hotel Caribe')).toBeInTheDocument();
  expect(screen.queryByText('Vuelo Valle')).not.toBeInTheDocument();
});

test('does not replace the active destination with an older late GraphQL response', async () => {
  const pendingOffers = {};

  server.use(
    graphqlApi.query('DestinationOffers', (req, res, ctx) => {
      const id = String(req.variables.destinoId);

      return new Promise((resolve) => {
        pendingOffers[id] = () => {
          const flight = id === '1' ? 'Vuelo Valle' : 'Vuelo Caribe';
          const hotel = id === '1' ? 'Hotel Valle' : 'Hotel Caribe';

          resolve(
            res(ctx.data(offerResponse(id, flight, hotel)))
          );
        };
      });
    })
  );

  window.location.hash = '#/destinos/1';
  render(<App />);

  await waitFor(() => {
    expect(pendingOffers['1']).toBeDefined();
  });

  window.location.hash = '#/destinos/2';

  await waitFor(() => {
    expect(pendingOffers['2']).toBeDefined();
  });

  await act(async () => {
    pendingOffers['2']();
  });

  expect(await screen.findByText('Vuelo Caribe')).toBeInTheDocument();

  await act(async () => {
    pendingOffers['1']();
  });

  expect(screen.getByText('Vuelo Caribe')).toBeInTheDocument();
  expect(screen.getByText('Hotel Caribe')).toBeInTheDocument();
  expect(screen.queryByText('Vuelo Valle')).not.toBeInTheDocument();
  expect(screen.queryByText('Hotel Valle')).not.toBeInTheDocument();
});

test('shows fallback flights and hotels when GraphQL is unavailable', async () => {
  server.use(
    graphqlApi.query('DestinationOffers', (req, res) => {
      return res.networkError('offline');
    })
  );

  window.location.hash = '#/destinos/1';
  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'la API GraphQL de vuelos y hoteles'
  );

  expect(screen.getByText('Cóndor Andino')).toBeInTheDocument();
  expect(screen.getByText('Refugio de los Andes')).toBeInTheDocument();
});

test('shows the 404 page for an unknown route', () => {
  window.location.hash = '#/no-existe';
  render(<App />);

  expect(
    screen.getByRole('heading', {
      name: /Esta página no está en el itinerario/,
    })
  ).toBeInTheDocument();
});
