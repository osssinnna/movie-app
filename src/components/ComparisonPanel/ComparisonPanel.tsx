import { Button } from "@vkontakte/vkui";
import { useComparison } from "../../hooks/useComparison";
import styles from "./ComparisonPanel.module.css";

function ComparisonPanel() {
  const { comparedMovies, clearComparison } = useComparison();

  if (comparedMovies.length === 0) {
    return null;
  }

  return (
    <section className={styles.panel}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Сравнение фильмов</h2>
          <p className={styles.subtitle}>Можно сравнить до двух фильмов</p>
        </div>

        <Button size="s" mode="secondary" onClick={clearComparison}>
          Очистить
        </Button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Параметр</th>
              {comparedMovies.map((movie) => (
                <th key={movie.id}>{movie.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Год выпуска</td>
              {comparedMovies.map((movie) => (
                <td key={movie.id}>{movie.year ?? "—"}</td>
              ))}
            </tr>
            <tr>
              <td>Рейтинг</td>
              {comparedMovies.map((movie) => (
                <td key={movie.id}>{movie.rating ?? "—"}</td>
              ))}
            </tr>
            <tr>
              <td>Жанры</td>
              {comparedMovies.map((movie) => (
                <td key={movie.id}>
                  {movie.genres.length > 0 ? movie.genres.join(", ") : "—"}
                </td>
              ))}
            </tr>
            <tr>
              <td>Длительность</td>
              {comparedMovies.map((movie) => (
                <td key={movie.id}>{movie.movieLength ?? "—"} мин.</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ComparisonPanel;
