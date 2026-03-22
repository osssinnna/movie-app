import { Button } from "@vkontakte/vkui";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieById } from "../../api/movies";

import { useFavorites } from "../../hooks/useFavorites";
import type { Movie } from "../../types/movie";
import styles from "./MoviesDetails.module.css";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";

function MovieDetailsPage() {
  const { id } = useParams();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  useEffect(() => {
    async function loadMovie() {
      if (!id) {
        setError("ID фильма не найден");
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const response = await getMovieById(id);
        setMovie(response);
      } catch (err) {
        setError("Не удалось загрузить информацию о фильме");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }

    loadMovie();
  }, [id]);

  if (isLoading) {
    return (
      <div className={styles.message}>Загрузка информации о фильме...</div>
    );
  }

  if (error) {
    return <div className={styles.message}>{error}</div>;
  }

  if (!movie) {
    return <div className={styles.message}>Фильм не найден</div>;
  }

  const title = movie.name || movie.alternativeName || "Без названия";
  const rating = movie.rating?.kp ?? "—";
  const posterUrl = movie.poster?.url || movie.poster?.previewUrl || "";
  const genres = movie.genres?.map((genre) => genre.name).join(", ") || "—";
  const releaseDate = movie.premiere?.world || movie.premiere?.russia || null;
  const favorite = isFavorite(movie.id);

  return (
    <>
      <section className={styles.page}>
        <div className={styles.card}>
          <div className={styles.posterColumn}>
            {posterUrl ? (
              <img src={posterUrl} alt={title} className={styles.poster} />
            ) : (
              <div className={styles.posterFallback}>Нет постера</div>
            )}
          </div>

          <div className={styles.infoColumn}>
            <h1 className={styles.title}>{title}</h1>

            <div className={styles.actions}>
              <Button
                size="m"
                onClick={() => {
                  if (favorite) {
                    removeFromFavorites(movie.id);
                  } else {
                    setIsConfirmModalOpen(true);
                  }
                }}
              >
                {favorite ? "Удалить из избранного" : "Добавить в избранное"}
              </Button>
            </div>

            <p className={styles.text}>
              <strong>Описание:</strong> {movie.description || "Нет описания"}
            </p>
            <p className={styles.text}>
              <strong>Рейтинг:</strong> {rating}
            </p>
            <p className={styles.text}>
              <strong>Год выпуска:</strong> {movie.year ?? "—"}
            </p>
            <p className={styles.text}>
              <strong>Дата выхода:</strong>{" "}
              {releaseDate
                ? new Date(releaseDate).toLocaleDateString()
                : "Неизвестно"}
            </p>
            <p className={styles.text}>
              <strong>Жанры:</strong> {genres}
            </p>
            <p className={styles.text}>
              <strong>Длительность:</strong> {movie.movieLength ?? "—"} мин.
            </p>
          </div>
        </div>
      </section>

      <ConfirmModal
        isOpen={isConfirmModalOpen}
        title="Добавить фильм в избранное?"
        message={`Вы уверены, что хотите добавить фильм "${title}" в избранное?`}
        onConfirm={() => {
          addToFavorites(movie);
          setIsConfirmModalOpen(false);
        }}
        onCancel={() => {
          setIsConfirmModalOpen(false);
        }}
      />
    </>
  );
}

export default MovieDetailsPage;
