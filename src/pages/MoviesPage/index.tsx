import { useEffect, useState } from "react";
import type { Movie } from "../../types/movie";
import { getMovies } from "../../api/movies";
import MovieCard from "../../components/MovieCard";
import { Link } from "react-router-dom";
import { mapMovieToMovieCardData } from "../../utils/movieMappers";

function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await getMovies(1);
        setMovies(response.docs);
      } catch (err) {
        setError("Не удалось загрузить фильмы");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadMovies();
  }, []);

  if (isLoading) {
    return <div>Загрузка фильмов...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <h1>Список всех фильмов</h1>
      {movies.length === 0 ? (
        <div>Фильмы не найдены</div>
      ) : (
        <ul>
          {movies.map((movie) => (
            <li key={movie.id}>
              <Link to={`/movie/${movie.id}`}>
                <MovieCard movie={mapMovieToMovieCardData(movie)} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MoviesPage;
