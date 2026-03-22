import { useParams } from "react-router-dom";
import type { Movie } from "../../types/movie";
import { getMovieById } from "../../api/movies";
import { useEffect, useState } from "react";
import { useFavorites } from "../../hooks/useFavorites";
import ConfirmModal from "../../components/ConfirmModal";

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
        setError("Фильм не найден");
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
    return <div>Загрузка информации о фильме...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!movie) {
    return <div>Фильм не найден</div>;
  }

  const title = movie.name || movie.alternativeName || "Без названия";
  const rating = movie.rating?.kp ?? "—";
  const posterUrl = movie.poster?.url || movie.poster?.previewUrl || "";
  const genres = movie.genres.map((genre) => genre.name).join(", ") || "";
  const releaseDate = movie.premiere?.world || movie.premiere?.russia || null;
  const favorite = isFavorite(movie.id);

  return (
    <div>
      <h1>{title}</h1>
      <button
        type="button"
        onClick={() => {
          if (favorite) {
            removeFromFavorites(movie.id);
          } else {
            setIsConfirmModalOpen(true);
          }
        }}
      >
        {favorite ? "Удалить из избранного" : "Добавить в избранное"}
      </button>
      {posterUrl ? (
        <img src={posterUrl} alt={title} width={240} />
      ) : (
        <div>No poster</div>
      )}

      <p>
        <strong>Описание: </strong> {movie.description || "Нет описания"}
      </p>
      <p>
        <strong>Рейтинг:</strong> {rating}
      </p>
      <p>
        <strong>Год выпуска:</strong> {movie.year ?? "—"}
      </p>
      <p>
        <strong>Жанры:</strong> {genres}
      </p>
      <p>
        <strong>Длительность:</strong> {movie.movieLength ?? "—"} мин.
      </p>
      <p>
        <strong>Дата выхода:</strong>{" "}
        {releaseDate
          ? new Date(releaseDate).toLocaleDateString()
          : "Неизвестно"}
      </p>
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
      ></ConfirmModal>
    </div>
  );
}

export default MovieDetailsPage;
