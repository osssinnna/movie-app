import { Button } from "@vkontakte/vkui";
import { Link } from "react-router-dom";
import type { MovieCardData } from "../../types/movieCard";
import styles from "./MovieCard.module.css";

type MovieCardProps = {
  movie: MovieCardData;
  isCompared?: boolean;
  onCompare?: () => void;
  to?: string;
};

function MovieCard({
  movie,
  isCompared = false,
  onCompare,
  to,
}: MovieCardProps) {
  const content = (
    <>
      <div className={styles.posterWrapper}>
        {movie.posterUrl ? (
          <img
            src={movie.posterUrl}
            alt={movie.title}
            className={styles.poster}
          />
        ) : (
          <div className={styles.posterFallback}>Нет постера</div>
        )}
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{movie.title}</h3>
        <p className={styles.meta}>Год: {movie.year ?? "—"}</p>
        <p className={styles.meta}>Рейтинг: {movie.rating ?? "—"}</p>
      </div>
    </>
  );

  return (
    <article className={styles.card}>
      {to ? (
        <Link to={to} className={styles.linkArea}>
          {content}
        </Link>
      ) : (
        <div className={styles.linkArea}>{content}</div>
      )}

      {onCompare && (
        <div className={styles.actions}>
          <Button
            size="s"
            mode={isCompared ? "secondary" : "primary"}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onCompare();
            }}
            stretched
          >
            {isCompared ? "Убрать" : "Сравнить"}
          </Button>
        </div>
      )}
    </article>
  );
}

export default MovieCard;
