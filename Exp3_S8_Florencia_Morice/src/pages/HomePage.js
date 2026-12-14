import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import DestinationCard from '../components/DestinationCard';
import { ApiNotice, LoadingMessage } from '../components/Feedback';
import { getWorkouts } from '../services/fitnessApi';

export default function HomePage() {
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
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span /> FITNESS PARA TODOS LOS DÍAS</p>
          <h1 id="hero-title">Entrena a tu ritmo</h1>
          <p className="hero-copy">Explora entrenamientos y descubre los ejercicios, repeticiones y calorías estimadas de cada sesión.</p>
          <Link className="button button-light" to="/entrenamientos">Explorar entrenamientos <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-caption"><span>FUERZA · CARDIO · FLEXIBILIDAD</span><span>Un entrenamiento a la vez</span></div>
      </section>

      <section className="home-intro content-width">
        <p className="eyebrow">MOVIMIENTO A TU MEDIDA</p>
        <div className="intro-grid">
          <h2>Encuentra tu<br />próximo ritmo.</h2>
          <div>
            <p>Fitness reúne sesiones de cardio, fuerza y flexibilidad para que elijas cómo moverte. Consulta los ejercicios y los detalles de cada entrenamiento.</p>
            <Link className="underlined-link" to="/entrenamientos">Ver todos los entrenamientos <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="content-width">
          <div className="section-heading">
            <div><p className="eyebrow">PARA EMPEZAR</p><h2>Entrenamientos destacados</h2></div>
            <Link className="underlined-link" to="/entrenamientos">Ver los 6 entrenamientos <span aria-hidden="true">→</span></Link>
          </div>
          <ApiNotice
            error={error}
            service="la API REST de entrenamientos"
            onRetry={() => setRetryCount((count) => count + 1)}
          />
          {loading ? <LoadingMessage>Cargando entrenamientos destacados...</LoadingMessage> : (
            <div className="destination-grid featured-grid workout-grid">
              {workouts.slice(0, 3).map((workout, index) => (
                <DestinationCard key={workout.id} workout={workout} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}