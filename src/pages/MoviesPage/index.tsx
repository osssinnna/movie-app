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
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setFilters(appliedFilters);
  }, [searchParams]);

  useEffect(() => {
    setMovies([]);
    setPage(1);
    setHasMore(true);
  }, [searchParams]);

  useEffect(() => {
    async function loadMovies() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await getMovies(page, appliedFilters);
        setMovies((prevMovies) =>
          page === 1 ? response.docs : [...prevMovies, ...response.docs]
        );

        setHasMore(page < response.pages);
      } catch (err) {
        setError("Не удалось загрузить фильмы");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadMovies();
  }, [page, searchParams]);

  useEffect(() => {
    function handleScroll() {
      const scrollPosition = window.innerHeight + window.scrollY;
      const threshold = document.body.offsetHeight - 300;

      if (scrollPosition >= threshold && !isLoading && hasMore) {
        setPage((prevPage) => prevPage + 1);
      }
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isLoading, hasMore]);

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

      {error && <div>{error}</div>}

      {!error &&
        (movies.length === 0 && !isLoading ? (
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

      {isLoading && movies.length === 0 && <div>Загрузка фильмов...</div>}
      {isLoading && movies.length > 0 && <div>Загружаем ещё фильмы...</div>}
    </div>
  );
}

export default MoviesPage;
