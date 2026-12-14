import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { ApiNotice, LoadingMessage } from '../components/Feedback';
import { getWorkoutDetails, getWorkouts } from '../services/fitnessApi';

export default function DestinationDetailPage() {
  const { id } = useParams();
  const [workout, setWorkout] = useState(null);
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [restError, setRestError] = useState(null);
  const [detailsError, setDetailsError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [loadedId, setLoadedId] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadedId(null);
    setWorkout(null);
    setDetails(null);
    setRestError(null);
    setDetailsError(null);
    Promise.all([getWorkouts(), getWorkoutDetails(id)]).then(([workoutsResult, detailsResult]) => {
      if (!active) return;
      setWorkout(workoutsResult.data.find((item) => String(item.id) === id) || null);
      setRestError(workoutsResult.error);
      setDetails(detailsResult.data);
      setDetailsError(detailsResult.error);
      setLoadedId(id);
      setLoading(false);
    });
    return () => { active = false; };
  }, [id, retryCount]);

  function retry() {
    setLoading(true);
    setLoadedId(null);
    setWorkout(null);
    setDetails(null);
    setRestError(null);
    setDetailsError(null);
    setRetryCount((count) => count + 1);
  }

  if (loading || loadedId !== id) return <LoadingMessage>Cargando entrenamiento y ejercicios...</LoadingMessage>;

  if (!workout) {
    return (
      <section className="not-found content-width">
        <p className="eyebrow">ENTRENAMIENTO NO ENCONTRADO</p>
        <h1>No encontramos este entrenamiento.</h1>
        <Link className="underlined-link" to="/entrenamientos">Ver entrenamientos <span aria-hidden="true">→</span></Link>
      </section>
    );
  }

  const exercises = details?.ejercicios || [];
  const totalCalories = exercises.reduce((total, exercise) => total + exercise.caloriasQuemadas, 0);

  return (
    <article className="detail-page workout-detail-page">
      <section className="detail-content content-width">
        <Link className="underlined-link workout-back-link" to="/entrenamientos"><span aria-hidden="true">←</span> Todos los entrenamientos</Link>
        <div className="page-heading workout-detail-heading">
          <p className="eyebrow">{workout.categoria}</p>
          <h1>{workout.titulo}</h1>
          <p className="page-lede">{workout.descripcion}</p>
        </div>
        <ApiNotice error={restError} service="la API REST de entrenamientos" onRetry={retry} />
        {detailsError && (
          <div className="api-notice" role="alert">
            <div>
              <strong>No se pudieron cargar los ejercicios</strong>
              <p>{detailsError.message} Puedes volver a intentarlo.</p>
            </div>
            <button className="text-button" type="button" onClick={retry}>Reintentar</button>
          </div>
        )}

        <dl className="workout-meta" aria-label="Detalles del entrenamiento">
          <div><dt>Duración</dt><dd>{workout.duracion} min</dd></div>
          <div><dt>Categoría</dt><dd>{workout.categoria}</dd></div>
          <div><dt>Nivel</dt><dd>{workout.nivel}</dd></div>
        </dl>

        <section className="activities-section workout-exercises" aria-labelledby="exercises-heading">
          <p className="eyebrow">PASO A PASO</p>
          <h2 id="exercises-heading">Ejercicios</h2>
          {detailsError ? (
            <p role="status">Los ejercicios no están disponibles en este momento.</p>
          ) : exercises.length > 0 ? (
            <ol className="exercise-list">
              {exercises.map((exercise) => (
                <li className="offer-row exercise-row" key={exercise.id}>
                  <div>
                    <h3>{exercise.nombre}</h3>
                    <p>{exercise.repeticiones}</p>
                  </div>
                  <div className="offer-price exercise-calories">
                    <strong>{exercise.caloriasQuemadas}</strong>
                    <span>kcal estimadas</span>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p>No hay ejercicios disponibles para este entrenamiento.</p>
          )}
          {details && (
            <div className="offer-row exercise-total">
              <strong>Total estimado</strong>
              <strong>{totalCalories} kcal</strong>
            </div>
          )}
        </section>
      </section>
    </article>
  );
}