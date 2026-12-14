import { useEffect, useState } from 'react';
import DestinationCard from '../components/DestinationCard';
import { ApiNotice, LoadingMessage } from '../components/Feedback';
import { getWorkouts } from '../services/fitnessApi';

export default function DestinationsPage() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getWorkouts().then((result) => {
      if (active) {
        setWorkouts(result.data);
        setError(result.error);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, [retryCount]);

  return (
    <section className="catalog-page content-width" aria-labelledby="catalog-title">
      <div className="page-heading">
        <p className="eyebrow">ELIGE CÓMO MOVERTE</p>
        <h1 id="catalog-title">Entrenamientos para cada día.</h1>
        <p className="page-lede">Explora las sesiones y encuentra una que se ajuste a tu ritmo.</p>
      </div>
      <ApiNotice error={error} service="la API REST de entrenamientos" onRetry={() => setRetryCount((count) => count + 1)} />
      {loading ? <LoadingMessage>Cargando entrenamientos...</LoadingMessage> : (
        <div className="destination-grid catalog-grid workout-grid">
          {workouts.map((workout, index) => (
            <DestinationCard key={workout.id} workout={workout} index={index} />
          ))}
        </div>
      )}
    </section>
  );
}