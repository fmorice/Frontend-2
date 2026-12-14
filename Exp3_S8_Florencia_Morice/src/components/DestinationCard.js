import { Link } from 'react-router';

export default function DestinationCard({ workout, index = 0 }) {
  return (
    <article className="destination-card workout-card" style={{ animationDelay: `${index * 70}ms` }}>
      <div className="destination-card-content workout-card-content">
        <p className="destination-country workout-category">{workout.categoria}</p>
        <h2><Link to={`/entrenamientos/${workout.id}`}>{workout.titulo}</Link></h2>
        <p className="destination-description workout-summary">{workout.duracion} min · Nivel {workout.nivel}</p>
        <Link className="underlined-link workout-card-link" to={`/entrenamientos/${workout.id}`}>
          Ver entrenamiento <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}