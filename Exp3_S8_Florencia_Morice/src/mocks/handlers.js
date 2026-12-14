
import { rest, graphql } from 'msw';
import workouts from '../data/workouts';

const graphqlApi = graphql.link('http://localhost:4000/graphql');

const workoutDetails = {
  1: {
    entrenamientoId: '1',
    ejercicios: [
      { id: 'cardio-1', nombre: 'Marcha rápida', repeticiones: '5 minutos', caloriasQuemadas: 35 },
      { id: 'cardio-2', nombre: 'Saltos de tijera', repeticiones: '3 series de 30 repeticiones', caloriasQuemadas: 45 },
      { id: 'cardio-3', nombre: 'Rodillas altas', repeticiones: '3 series de 30 segundos', caloriasQuemadas: 30 },
    ],
  },
  2: {
    entrenamientoId: '2',
    ejercicios: [
      { id: 'fuerza-1', nombre: 'Sentadillas', repeticiones: '3 series de 12 repeticiones', caloriasQuemadas: 40 },
      { id: 'fuerza-2', nombre: 'Flexiones de brazos', repeticiones: '3 series de 10 repeticiones', caloriasQuemadas: 35 },
      { id: 'fuerza-3', nombre: 'Plancha', repeticiones: '3 series de 30 segundos', caloriasQuemadas: 20 },
    ],
  },
  3: {
    entrenamientoId: '3',
    ejercicios: [
      { id: 'yoga-1', nombre: 'Saludo al sol', repeticiones: '3 rondas', caloriasQuemadas: 25 },
      { id: 'yoga-2', nombre: 'Postura del árbol', repeticiones: '30 segundos por lado', caloriasQuemadas: 10 },
      { id: 'yoga-3', nombre: 'Perro boca abajo', repeticiones: '3 veces durante 30 segundos', caloriasQuemadas: 15 },
    ],
  },
  4: {
    entrenamientoId: '4',
    ejercicios: [
      { id: 'hiit-1', nombre: 'Burpees', repeticiones: '4 series de 12 repeticiones', caloriasQuemadas: 70 },
      { id: 'hiit-2', nombre: 'Escaladores', repeticiones: '4 series de 30 segundos', caloriasQuemadas: 55 },
      { id: 'hiit-3', nombre: 'Saltos en sentadilla', repeticiones: '4 series de 15 repeticiones', caloriasQuemadas: 60 },
    ],
  },
  5: {
    entrenamientoId: '5',
    ejercicios: [
      { id: 'piernas-1', nombre: 'Zancadas', repeticiones: '3 series de 12 por lado', caloriasQuemadas: 45 },
      { id: 'piernas-2', nombre: 'Puente de glúteos', repeticiones: '4 series de 15 repeticiones', caloriasQuemadas: 35 },
      { id: 'piernas-3', nombre: 'Sentadilla sumo', repeticiones: '3 series de 12 repeticiones', caloriasQuemadas: 40 },
    ],
  },
  6: {
    entrenamientoId: '6',
    ejercicios: [
      { id: 'movilidad-1', nombre: 'Círculos de cadera', repeticiones: '2 series de 30 segundos por lado', caloriasQuemadas: 10 },
      { id: 'movilidad-2', nombre: 'Rotaciones torácicas', repeticiones: '2 series de 10 por lado', caloriasQuemadas: 12 },
      { id: 'movilidad-3', nombre: 'Gato y vaca', repeticiones: '2 series de 12 repeticiones', caloriasQuemadas: 12 },
    ],
  },
};

const handlers = [
  rest.get('http://localhost:3001/entrenamientos', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json(workouts));
  }),

  graphqlApi.query('WorkoutDetails', (req, res, ctx) => {
    const id = String(req.variables.entrenamientoId);
    return res(ctx.data({ workoutDetails: workoutDetails[id] || null }));
  }),
];

export { handlers };
