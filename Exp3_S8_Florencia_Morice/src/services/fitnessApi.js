import fallbackWorkouts from '../data/workouts';

const restUrl = process.env.REACT_APP_REST_API_URL || 'http://localhost:3001/entrenamientos';
const graphqlUrl = process.env.REACT_APP_GRAPHQL_API_URL || 'http://localhost:4000/graphql';

export class ApiError extends Error {
  constructor(type, message) {
    super(message);
    this.type = type;
  }
}

async function request(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new ApiError('connection', 'No se pudo conectar con el servidor.');
  }

  if (!response.ok) {
    throw new ApiError('http', `El servidor respondió con el estado HTTP ${response.status}.`);
  }

  try {
    return await response.json();
  } catch (error) {
    throw new ApiError('response', 'El servidor envió una respuesta que no se pudo leer.');
  }
}

export async function getWorkouts() {
  try {
    return { data: await request(restUrl), source: 'api', error: null };
  } catch (error) {
    return { data: fallbackWorkouts, source: 'fallback', error };
  }
}

const workoutDetailsQuery = `
  query WorkoutDetails($entrenamientoId: ID!) {
    workoutDetails(entrenamientoId: $entrenamientoId) {
      entrenamientoId
      ejercicios {
        id
        nombre
        repeticiones
        caloriasQuemadas
      }
    }
  }
`;

export async function getWorkoutDetails(workoutId) {
  try {
    const result = await request(graphqlUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: workoutDetailsQuery,
        variables: { entrenamientoId: String(workoutId) },
      }),
    });

    if (result.errors || !result.data || !Object.prototype.hasOwnProperty.call(result.data, 'workoutDetails')) {
      throw new ApiError('response', 'GraphQL no pudo entregar los detalles del entrenamiento.');
    }

    return { data: result.data.workoutDetails, source: 'api', error: null };
  } catch (error) {
    return { data: null, source: 'fallback', error };
  }
}
