import { fireEvent, render, screen } from '@testing-library/react';
import { graphql, rest } from 'msw';
import { server } from './mocks/server';
import workouts from './data/workouts';
import { ApiNotice, LoadingMessage } from './components/Feedback';
import App from './App';

const graphqlApi = graphql.link('http://localhost:4000/graphql');
const cardioExercises = [
  { id: 'cardio-1', nombre: 'Marcha rápida', repeticiones: '5 minutos', caloriasQuemadas: 35 },
  { id: 'cardio-2', nombre: 'Saltos de tijera', repeticiones: '3 series de 30 repeticiones', caloriasQuemadas: 45 },
  { id: 'cardio-3', nombre: 'Rodillas altas', repeticiones: '3 series de 30 segundos', caloriasQuemadas: 30 },
];

beforeEach(() => {
  window.location.hash = '#/';
});

afterEach(() => {
  server.resetHandlers();
  window.location.hash = '#/';
});

test('muestra el título principal de Fitness en el inicio', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Entrena a tu ritmo' })).toBeInTheDocument();
});

test('carga y muestra los tres entrenamientos destacados en el inicio', async () => {
  render(<App />);

  for (const workout of workouts.slice(0, 3)) {
    expect(await screen.findByRole('link', { name: workout.titulo })).toBeInTheDocument();
  }
});

test('muestra el error REST en HomePage y permite reintentar con éxito', async () => {
  let attempts = 0;
  server.use(
    rest.get('http://localhost:3001/entrenamientos', (req, res, ctx) => {
      attempts += 1;
      if (attempts === 1) return res.networkError('offline');
      return res(ctx.json(workouts));
    })
  );

  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent('No hay conexión con la API REST de entrenamientos');
  expect(await screen.findByRole('link', { name: 'Cardio inicial' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

  expect(await screen.findByRole('link', { name: 'Cardio inicial' })).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(attempts).toBe(2);
});

test('permite navegar desde el inicio al catálogo de entrenamientos', async () => {
  render(<App />);

  fireEvent.click(screen.getByRole('link', { name: /Explorar entrenamientos/ }));

  expect(await screen.findByRole('heading', { name: 'Entrenamientos para cada día.' })).toBeInTheDocument();
});

test('muestra los seis entrenamientos en el catálogo', async () => {
  window.location.hash = '#/entrenamientos';
  render(<App />);

  for (const workout of workouts) {
    expect(await screen.findByRole('heading', { name: workout.titulo })).toBeInTheDocument();
  }
});

test('muestra duración, categoría y nivel en las tarjetas del catálogo', async () => {
  window.location.hash = '#/entrenamientos';
  render(<App />);

  for (const workout of workouts) {
    expect(await screen.findByText(`${workout.duracion} min · Nivel ${workout.nivel}`)).toBeInTheDocument();
    expect(screen.getAllByText(workout.categoria).length).toBeGreaterThan(0);
  }
});

test('muestra datos de respaldo en el catálogo y recupera la API al reintentar', async () => {
  let attempts = 0;
  server.use(
    rest.get('http://localhost:3001/entrenamientos', (req, res, ctx) => {
      attempts += 1;
      if (attempts === 1) return res.networkError('offline');
      return res(ctx.json(workouts));
    })
  );
  window.location.hash = '#/entrenamientos';
  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent('No hay conexión con la API REST de entrenamientos');
  for (const workout of workouts) {
    expect(await screen.findByRole('heading', { name: workout.titulo })).toBeInTheDocument();
  }

  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

  expect(await screen.findByRole('heading', { name: 'Cardio inicial' })).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(attempts).toBe(2);
});

test('abre el detalle al seleccionar Cardio inicial', async () => {
  window.location.hash = '#/entrenamientos';
  render(<App />);

  fireEvent.click(await screen.findByRole('link', { name: 'Cardio inicial' }));

  expect(await screen.findByRole('heading', { name: 'Cardio inicial' })).toBeInTheDocument();
});

test('muestra los tres ejercicios del detalle de Cardio inicial', async () => {
  window.location.hash = '#/entrenamientos/1';
  render(<App />);

  for (const exercise of cardioExercises) {
    expect(await screen.findByText(exercise.nombre)).toBeInTheDocument();
  }
});

test('muestra el total estimado de 110 kcal en el detalle', async () => {
  window.location.hash = '#/entrenamientos/1';
  render(<App />);

  expect(await screen.findByText('110 kcal')).toBeInTheDocument();
});

test('muestra un mensaje cuando el ID del entrenamiento no existe', async () => {
  window.location.hash = '#/entrenamientos/99';
  render(<App />);

  expect(await screen.findByRole('heading', { name: 'No encontramos este entrenamiento.' })).toBeInTheDocument();
});

test('muestra un aviso GraphQL y permite reintentar la carga de ejercicios', async () => {
  let attempts = 0;
  server.use(
    graphqlApi.query('WorkoutDetails', (req, res, ctx) => {
      attempts += 1;
      if (attempts === 1) return res.networkError('offline');
      return res(ctx.data({
        workoutDetails: {
          entrenamientoId: '1',
          ejercicios: cardioExercises,
        },
      }));
    })
  );

  window.location.hash = '#/entrenamientos/1';
  render(<App />);

  expect(await screen.findByRole('alert')).toHaveTextContent('No se pudieron cargar los ejercicios');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));

  expect(await screen.findByText('Marcha rápida')).toBeInTheDocument();
  expect(screen.getByText('Saltos de tijera')).toBeInTheDocument();
  expect(screen.getByText('Rodillas altas')).toBeInTheDocument();
  expect(attempts).toBe(2);
});

test('muestra la página 404 para una ruta desconocida', () => {
  window.location.hash = '#/ruta-desconocida';
  render(<App />);

  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Volver al inicio/ })).toBeInTheDocument();
});

test('muestra LoadingMessage con su texto predeterminado', () => {
  render(<LoadingMessage />);

  expect(screen.getByRole('status')).toHaveTextContent('Cargando información...');
});

test('no muestra ApiNotice cuando no existe un error', () => {
  const { container } = render(<ApiNotice error={null} service="la API de prueba" onRetry={jest.fn()} />);

  expect(container).toBeEmptyDOMElement();
});

test.each([
  ['connection', 'No hay conexión con la API de prueba'],
  ['http', 'Respuesta HTTP no exitosa en la API de prueba'],
  ['response', 'No se pudo leer la respuesta de la API de prueba'],
])('muestra el aviso ApiNotice para el error %s', (type, title) => {
  const onRetry = jest.fn();
  render(<ApiNotice error={{ type, message: 'Error de prueba.' }} service="la API de prueba" onRetry={onRetry} />);

  expect(screen.getByRole('alert')).toHaveTextContent(title);
  expect(screen.getByRole('alert')).toHaveTextContent('Error de prueba.');
  fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
  expect(onRetry).toHaveBeenCalledTimes(1);
});
