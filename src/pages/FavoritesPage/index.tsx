import { Button } from "@vkontakte/vkui";
import { useFavorites } from "../../hooks/useFavorites";
import styles from "./FavoritesPage.module.css";

function FavoritesPage() {
  const { favorites, removeFromFavorites } = useFavorites();

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Избранные фильмы</h1>
        <p className={styles.subtitle}>Сохранено: {favorites.length}</p>
      </div>

      {favorites.length === 0 ? (
        <div className={styles.message}>Список избранного пока пуст</div>
      ) : (
        <ul className={styles.list}>
          {favorites.map((movie) => {
            const title = movie.name || movie.alternativeName || "Без названия";

            return (
              <li key={movie.id} className={styles.item}>
                <div className={styles.posterColumn}>
                  {movie.posterUrl ? (
                    <img
                      src={movie.posterUrl}
                      alt={title}
                      className={styles.poster}
                    />
                  ) : (
                    <div className={styles.posterFallback}>Нет постера</div>
                  )}
                </div>

                <div className={styles.infoColumn}>
                  <h2 className={styles.movieTitle}>{title}</h2>
                  <p className={styles.meta}>Год: {movie.year ?? "—"}</p>
                  <p className={styles.meta}>Рейтинг: {movie.rating ?? "—"}</p>
                  <p className={styles.meta}>
                    Жанры: {movie.genres.length ? movie.genres.join(", ") : "—"}
                  </p>
                  <p className={styles.meta}>
                    Длительность: {movie.movieLength ?? "—"} мин.
                  </p>
                </div>

                <div className={styles.actions}>
                  <Button
                    size="m"
                    mode="secondary"
                    onClick={() => removeFromFavorites(movie.id)}
                  >
                    Удалить
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default FavoritesPage;
