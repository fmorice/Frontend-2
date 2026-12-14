const { createServer } = require('node:http');
const { buildSchema } = require('graphql');
const { createHandler } = require('graphql-http/lib/use/node');

const workouts = [
  {
    entrenamientoId: '1',
    ejercicios: [
      { id: 'cardio-1', nombre: 'Marcha rápida', repeticiones: '5 minutos', caloriasQuemadas: 35 },
      { id: 'cardio-2', nombre: 'Saltos de tijera', repeticiones: '3 series de 30 repeticiones', caloriasQuemadas: 45 },
      { id: 'cardio-3', nombre: 'Rodillas altas', repeticiones: '3 series de 30 segundos', caloriasQuemadas: 30 },
    ],
  },
  {
    entrenamientoId: '2',
    ejercicios: [
      { id: 'fuerza-1', nombre: 'Sentadillas', repeticiones: '3 series de 12 repeticiones', caloriasQuemadas: 40 },
      { id: 'fuerza-2', nombre: 'Flexiones de brazos', repeticiones: '3 series de 10 repeticiones', caloriasQuemadas: 35 },
      { id: 'fuerza-3', nombre: 'Plancha', repeticiones: '3 series de 30 segundos', caloriasQuemadas: 20 },
    ],
  },
  {
    entrenamientoId: '3',
    ejercicios: [
      { id: 'yoga-1', nombre: 'Saludo al sol', repeticiones: '3 rondas', caloriasQuemadas: 25 },
      { id: 'yoga-2', nombre: 'Postura del árbol', repeticiones: '30 segundos por lado', caloriasQuemadas: 10 },
      { id: 'yoga-3', nombre: 'Perro boca abajo', repeticiones: '3 veces durante 30 segundos', caloriasQuemadas: 15 },
    ],
  },
  {
    entrenamientoId: '4',
    ejercicios: [
      { id: 'hiit-1', nombre: 'Burpees', repeticiones: '4 series de 12 repeticiones', caloriasQuemadas: 70 },
      { id: 'hiit-2', nombre: 'Escaladores', repeticiones: '4 series de 30 segundos', caloriasQuemadas: 55 },
      { id: 'hiit-3', nombre: 'Saltos en sentadilla', repeticiones: '4 series de 15 repeticiones', caloriasQuemadas: 60 },
    ],
  },
  {
    entrenamientoId: '5',
    ejercicios: [
      { id: 'piernas-1', nombre: 'Zancadas', repeticiones: '3 series de 12 por lado', caloriasQuemadas: 45 },
      { id: 'piernas-2', nombre: 'Puente de glúteos', repeticiones: '4 series de 15 repeticiones', caloriasQuemadas: 35 },
      { id: 'piernas-3', nombre: 'Sentadilla sumo', repeticiones: '3 series de 12 repeticiones', caloriasQuemadas: 40 },
    ],
  },
  {
    entrenamientoId: '6',
    ejercicios: [
      { id: 'movilidad-1', nombre: 'Círculos de cadera', repeticiones: '2 series de 30 segundos por lado', caloriasQuemadas: 10 },
      { id: 'movilidad-2', nombre: 'Rotaciones torácicas', repeticiones: '2 series de 10 por lado', caloriasQuemadas: 12 },
      { id: 'movilidad-3', nombre: 'Gato y vaca', repeticiones: '2 series de 12 repeticiones', caloriasQuemadas: 12 },
    ],
  },
];

const schema = buildSchema(`
  type Ejercicio {
    id: ID!
    nombre: String!
    repeticiones: String!
    caloriasQuemadas: Float!
  }
  type WorkoutDetails {
    entrenamientoId: ID!
    ejercicios: [Ejercicio!]!
  }
  type Query {
    workoutDetails(entrenamientoId: ID!): WorkoutDetails
  }
`);

const handler = createHandler({
  schema,
  rootValue: {
    workoutDetails: ({ entrenamientoId }) => {
      const selectedWorkout = workouts.find(
        (workout) => workout.entrenamientoId === String(entrenamientoId),
      );
      return selectedWorkout || null;
    },
  },
});

const port = process.env.PORT || process.env.GRAPHQL_PORT || 4000;
const server = createServer((request, response) => {
  response.setHeader('Access-Control-Allow-Origin', process.env.ALLOWED_ORIGIN || '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (request.method === 'OPTIONS') {
    response.writeHead(204).end();
    return;
  }
  if (request.url === '/graphql' || request.url.startsWith('/graphql?')) {
    handler(request, response);
    return;
  }
  response.writeHead(404).end('Usa el endpoint /graphql');
});

server.listen(port, '0.0.0.0', () => {
  console.log(`GraphQL disponible en http://localhost:${port}/graphql`);
});