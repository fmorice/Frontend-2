import { rest, graphql } from 'msw';
import { server } from '../mocks/server';
import workouts from '../data/workouts';
import { ApiError, getWorkoutDetails, getWorkouts } from './fitnessApi';

const graphqlApi = graphql.link('http://localhost:4000/graphql');

afterEach(() => {
  server.resetHandlers();
});

test('returns all six workouts from the REST API', async () => {
  const result = await getWorkouts();

  expect(result.data).toHaveLength(6);
  expect(result.data.map((workout) => workout.titulo)).toEqual(workouts.map((workout) => workout.titulo));
  expect(result.source).toBe('api');
  expect(result.error).toBeNull();
});

test('uses local workout data when the REST connection fails', async () => {
  server.use(
    rest.get('http://localhost:3001/entrenamientos', (req, res) => {
      return res.networkError('offline');
    })
  );

  const result = await getWorkouts();

  expect(result.data).toEqual(workouts);
  expect(result.source).toBe('fallback');
  expect(result.error).toBeInstanceOf(ApiError);
  expect(result.error.type).toBe('connection');
});

test('uses local workout data when the REST API responds with HTTP 503', async () => {
  server.use(
    rest.get('http://localhost:3001/entrenamientos', (req, res, ctx) => {
      return res(ctx.status(503), ctx.json({ message: 'Servicio no disponible.' }));
    })
  );

  const result = await getWorkouts();

  expect(result.data).toEqual(workouts);
  expect(result.source).toBe('fallback');
  expect(result.error).toBeInstanceOf(ApiError);
  expect(result.error.type).toBe('http');
  expect(result.error.message).toContain('503');
});

test('uses local workout data when the REST response contains invalid JSON', async () => {
  server.use(
    rest.get('http://localhost:3001/entrenamientos', (req, res, ctx) => {
      return res(ctx.status(200), ctx.text('respuesta no válida'));
    })
  );

  const result = await getWorkouts();

  expect(result.data).toEqual(workouts);
  expect(result.source).toBe('fallback');
  expect(result.error).toBeInstanceOf(ApiError);
  expect(result.error.type).toBe('response');
  expect(result.error.message).toContain('no se pudo leer');
});

test('returns the three expected exercises for workout 1 from GraphQL', async () => {
  const result = await getWorkoutDetails('1');

  expect(result.data.entrenamientoId).toBe('1');
  expect(result.data.ejercicios).toEqual([
    { id: 'cardio-1', nombre: 'Marcha rápida', repeticiones: '5 minutos', caloriasQuemadas: 35 },
    { id: 'cardio-2', nombre: 'Saltos de tijera', repeticiones: '3 series de 30 repeticiones', caloriasQuemadas: 45 },
    { id: 'cardio-3', nombre: 'Rodillas altas', repeticiones: '3 series de 30 segundos', caloriasQuemadas: 30 },
  ]);
  expect(result.source).toBe('api');
  expect(result.error).toBeNull();
});

test('returns null for an unknown workout without a connection error', async () => {
  const result = await getWorkoutDetails('99');

  expect(result.data).toBeNull();
  expect(result.source).toBe('api');
  expect(result.error).toBeNull();
});

test('returns a controlled connection error when GraphQL is unavailable', async () => {
  server.use(
    graphqlApi.query('WorkoutDetails', (req, res) => {
      return res.networkError('offline');
    })
  );

  const result = await getWorkoutDetails('1');

  expect(result.data).toBeNull();
  expect(result.source).toBe('fallback');
  expect(result.error).toBeInstanceOf(ApiError);
  expect(result.error.type).toBe('connection');
});

test('returns a response error when GraphQL returns errors', async () => {
  server.use(
    graphqlApi.query('WorkoutDetails', (req, res, ctx) => {
      return res(ctx.errors([{ message: 'Respuesta GraphQL inválida.' }]));
    })
  );

  const result = await getWorkoutDetails('1');

  expect(result.data).toBeNull();
  expect(result.source).toBe('fallback');
  expect(result.error).toBeInstanceOf(ApiError);
  expect(result.error.type).toBe('response');
});
