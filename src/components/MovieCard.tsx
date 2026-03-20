import type { Movie } from "../types/movie";

type MovieCardProps = {
  movie: Movie;
};

function MovieCard({ movie }: MovieCardProps) {
  const title = movie.name || movie.alternativeName || "Без названия";
  const rating = movie.rating?.kp ?? "—";
  const posterUrl = movie.poster?.previewUrl || movie.poster?.url || "";

  return (
    <article>
      <div>
        {posterUrl ? (
          <img src={posterUrl} alt={title} />
        ) : (
          <div>Нет постера</div>
        )}
      </div>
      <div>
        <h3>{title}</h3>
        <p>Год: {movie.year ?? "—"}</p>
        <p>Рейтинг: {rating}</p>
      </div>
    </article>
  );
}

export default MovieCard;
