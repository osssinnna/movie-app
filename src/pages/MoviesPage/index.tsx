import { useEffect, useState } from "react";
import type { Movie } from "../../types/movie";
import { getMovies } from "../../api/movies";
import MovieCard from "../../components/MovieCard";
import { Link, useSearchParams } from "react-router-dom";
import { mapMovieToMovieCardData } from "../../utils/movieMappers";
import type { MoviesFilters } from "../../types/filters";
import {
  emptyFilters,
  getFiltersFromSearchParams,
  setFiltersToSearchParams,
} from "../../utils/queryParams";
import FiltersPanel from "../../components/FiltersPanel";

function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const appliedFilters = getFiltersFromSearchParams(searchParams);
  const [filters, setFilters] = useState<MoviesFilters>(appliedFilters);

  useEffect(() => {
    setFilters(appliedFilters);
  }, [searchParams]);

  useEffect(() => {
    async function loadMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await getMovies(1, appliedFilters);
        setMovies(response.docs);
      } catch (err) {
        setError("Не удалось загрузить фильмы");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadMovies();
  }, [searchParams]);

  return (
    <div>
      <h1>Список всех фильмов</h1>

      <FiltersPanel
        filters={filters}
        onChange={setFilters}
        onApply={() => {
          setSearchParams(setFiltersToSearchParams(filters));
        }}
        onReset={() => {
          setFilters(emptyFilters);
          setSearchParams(new URLSearchParams());
        }}
      />

      {isLoading && <div>Загрузка фильмов...</div>}

      {error && <div>{error}</div>}

      {!isLoading &&
        !error &&
        (movies.length === 0 ? (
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
        ))}
    </div>
  );
}

export default MoviesPage;
