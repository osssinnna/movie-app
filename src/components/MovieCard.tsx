import type { MovieCardData } from "../types/movieCard";

type MovieCardProps = {
  movie: MovieCardData;
};

function MovieCard({ movie }: MovieCardProps) {
  return (
    <article>
      <div>
        {movie.posterUrl ? (
          <img src={movie.posterUrl} alt={movie.title} />
        ) : (
          <div>Нет постера</div>
        )}
      </div>
      <div>
        <h3>{movie.title}</h3>
        <p>Год: {movie.year ?? "—"}</p>
        <p>Рейтинг: {movie.rating ?? "—"}</p>
      </div>
    </article>
  );
}

export default MovieCard;
